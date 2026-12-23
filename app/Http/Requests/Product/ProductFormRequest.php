<?php

namespace App\Http\Requests\Product;

use App\Models\Product;
use App\Models\ProductSlugAlias;
use Closure;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

abstract class ProductFormRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isAdmin() ?? false;
    }

    protected function prepareForValidation(): void
    {
        if (! $this->has('model') && $this->has('model_code')) {
            $this->merge(['model' => $this->input('model_code')]);
        }

        if (! $this->has('desc') && $this->has('description')) {
            $this->merge(['desc' => $this->input('description')]);
        }

        if (! $this->has('specs') && $this->has('specifications')) {
            $this->merge(['specs' => $this->input('specifications')]);
        }

        if (! $this->filled('category') && $this->filled('category_id')) {
            $catName = \App\Models\Category::query()->whereKey((int) $this->input('category_id'))->value('name');
            if ($catName) {
                $this->merge(['category' => $catName]);
            }
        } elseif (! $this->filled('category') && $this->filled('category_slug')) {
            $catName = \App\Models\Category::query()->where('slug', trim((string) $this->input('category_slug')))->value('name');
            if ($catName) {
                $this->merge(['category' => $catName]);
            }
        }

        if ($this->filled('slug')) {
            $this->merge([
                'slug' => Str::slug((string) $this->input('slug')),
            ]);
        } elseif ($this->isMethod('post') && $this->filled('model')) {
            $this->merge([
                'slug' => Str::slug((string) $this->input('model')),
            ]);
        }

        foreach (['model', 'name', 'category', 'brand', 'business_scale'] as $field) {
            if ($this->has($field) && is_string($this->input($field))) {
                $this->merge([$field => trim($this->input($field))]);
            }
        }
    }

    /**
     * @return array<string, mixed>
     */
    protected function baseRules(?Product $existing = null): array
    {
        $slugRule = Rule::unique('products', 'slug');
        if ($existing) {
            $slugRule->ignore($existing->id);
        }

        return [
            'model' => ['required', 'string', 'max:80'],
            'slug' => [
                'required',
                'string',
                'max:120',
                'regex:/^[a-z0-9]+(?:-[a-z0-9]+)*$/',
                $slugRule,
                function (string $attribute, mixed $value, Closure $fail) use ($existing): void {
                    $aliasQuery = ProductSlugAlias::query()->where('alias', $value);
                    if ($existing) {
                        $aliasQuery->where('product_id', '!=', $existing->id);
                    }
                    if ($aliasQuery->exists()) {
                        $fail('Slug sudah dipakai sebagai alias produk lain.');
                    }
                },
            ],
            'name' => ['required', 'string', 'max:160'],
            'category' => ['required', 'string', 'max:100'],
            'brand' => ['nullable', 'string', 'max:100'],
            'business_scale' => ['nullable', 'string', 'max:60'],
            'short_description' => ['nullable', 'string', 'max:500'],
            'desc' => ['nullable', 'string', 'max:5000'],
            'is_featured' => ['nullable', 'boolean'],
            'status' => ['nullable', Rule::in([Product::STATUS_PUBLISHED, Product::STATUS_DRAFT, Product::STATUS_ARCHIVED])],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:100000'],
            'specs' => ['nullable'],
            'i18n' => ['nullable'],
            'images' => ['nullable', 'array', 'max:10'],
            'images.*' => [
                'file',
                function (string $attribute, mixed $value, Closure $fail): void {
                    if ($value instanceof UploadedFile) {
                        $this->validateUploadedImage($value, $fail);
                    }
                },
            ],
            'delete_image_ids' => ['nullable', 'array', 'max:20'],
            'delete_image_ids.*' => ['integer', 'min:1'],
            'primary_image_id' => ['nullable', 'integer', 'min:1'],
            'image' => [
                ($existing || ! empty($this->file('images'))) ? 'nullable' : 'required',
                function (string $attribute, mixed $value, Closure $fail): void {
                    if ($value === null || $value === '') {
                        return;
                    }

                    if ($value instanceof UploadedFile) {
                        $this->validateUploadedImage($value, $fail);

                        return;
                    }

                    if (is_string($value)) {
                        $trimmed = trim($value);
                        if (str_contains($trimmed, '..') || ! preg_match('#^/(images|storage)/[A-Za-z0-9/_\-.]+$#', $trimmed)) {
                            $fail('Path foto tidak valid.');
                        }

                        return;
                    }

                    $fail('Format foto tidak valid.');
                },
            ],
        ];
    }

    /**
     * Validasi tambahan untuk `specs` (JSON objek string atau array asosiatif) dan `i18n`.
     *
     * @return list<Closure>
     */
    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $specs = $this->input('specs');
                if ($specs === null || $specs === '') {
                    return;
                }

                $parsed = $this->parseSpecs($specs);
                if ($parsed === null) {
                    $validator->errors()->add('specs', 'Spesifikasi harus berupa objek JSON yang valid (pasangan parameter dan nilai).');

                    return;
                }

                if (count($parsed) > 60) {
                    $validator->errors()->add('specs', 'Maksimal 60 baris spesifikasi.');

                    return;
                }

                foreach ($parsed as $key => $val) {
                    if (! is_string($key) || trim($key) === '' || mb_strlen($key) > 100) {
                        $validator->errors()->add('specs', 'Setiap parameter spesifikasi wajib diisi (maks. 100 karakter).');

                        return;
                    }
                    if (! is_scalar($val) || trim((string) $val) === '' || mb_strlen((string) $val) > 500) {
                        $validator->errors()->add('specs', 'Setiap nilai spesifikasi harus berupa teks/angka (maks. 500 karakter).');

                        return;
                    }
                }
            },
            function (Validator $validator): void {
                $i18n = $this->input('i18n');
                if ($i18n === null || $i18n === '') {
                    return;
                }
                if (is_string($i18n)) {
                    $decoded = json_decode($i18n, true);
                    if (json_last_error() !== JSON_ERROR_NONE || ! is_array($decoded)) {
                        $validator->errors()->add('i18n', 'Field i18n harus berupa JSON objek yang valid.');
                    }
                } elseif (! is_array($i18n)) {
                    $validator->errors()->add('i18n', 'Field i18n harus berupa objek/array.');
                }
            },
        ];
    }

    /**
     * @return array<string, mixed>|null
     */
    public function parsedSpecs(): ?array
    {
        $raw = $this->input('specs');
        if ($raw === null || $raw === '') {
            return [];
        }

        $parsed = $this->parseSpecs($raw);
        if ($parsed === null) {
            return null;
        }

        $clean = [];
        foreach ($parsed as $k => $v) {
            $clean[trim((string) $k)] = trim((string) $v);
        }

        return $clean;
    }

    /**
     * @return array<string, mixed>|null
     */
    public function parsedI18n(): ?array
    {
        $raw = $this->input('i18n');
        if ($raw === null || $raw === '') {
            return null;
        }
        if (is_array($raw)) {
            return $raw;
        }
        if (is_string($raw)) {
            $decoded = json_decode($raw, true);

            return (json_last_error() === JSON_ERROR_NONE && is_array($decoded)) ? $decoded : null;
        }

        return null;
    }

    /**
     * @return array<string, mixed>|null
     */
    private function parseSpecs(mixed $specs): ?array
    {
        if (is_array($specs)) {
            return array_is_list($specs) && ! empty($specs) ? null : $specs;
        }

        if (is_string($specs)) {
            $decoded = json_decode($specs, true);
            if (json_last_error() !== JSON_ERROR_NONE || ! is_array($decoded)) {
                return null;
            }
            if (array_is_list($decoded) && ! empty($decoded)) {
                return null;
            }

            return $decoded;
        }

        return null;
    }

    private function validateUploadedImage(UploadedFile $file, Closure $fail): void
    {
        if (! $file->isValid()) {
            $fail('File gambar gagal diunggah.');

            return;
        }
        $allowedMimes = ['image/jpeg', 'image/png', 'image/webp'];
        if (! in_array($file->getMimeType(), $allowedMimes, true)) {
            $fail('Format foto harus JPG, PNG, atau WebP.');

            return;
        }
        $allowedExt = ['jpg', 'jpeg', 'png', 'webp'];
        if (! in_array(strtolower($file->getClientOriginalExtension()), $allowedExt, true)) {
            $fail('Ekstensi foto harus .jpg, .jpeg, .png, atau .webp.');

            return;
        }
        if ($file->getSize() > 8 * 1024 * 1024) {
            $fail('Ukuran foto maksimal 8 MB.');

            return;
        }
        $realPath = $file->getRealPath();
        if (! $realPath || @getimagesize($realPath) === false) {
            $fail('Isi file bukan gambar yang valid.');
        }
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'model.required' => 'Model wajib diisi.',
            'model.max' => 'Model maksimal 80 karakter.',
            'slug.required' => 'Slug tidak boleh kosong.',
            'slug.regex' => 'Slug hanya boleh berisi huruf kecil, angka, dan tanda hubung (-).',
            'slug.unique' => 'Slug sudah dipakai produk lain.',
            'name.required' => 'Nama produk wajib diisi.',
            'name.max' => 'Nama produk maksimal 160 karakter.',
            'category.required' => 'Kategori wajib diisi.',
            'category.max' => 'Kategori maksimal 100 karakter.',
            'image.required' => 'Foto produk wajib diunggah.',
            'status.in' => 'Status hanya boleh published, draft, atau archived.',
        ];
    }
}
