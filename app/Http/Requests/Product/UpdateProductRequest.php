<?php

namespace App\Http\Requests\Product;

use App\Models\Product;

class UpdateProductRequest extends ProductFormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $slug = (string) ($this->route('product') instanceof Product
            ? $this->route('product')->slug
            : $this->route('slug', $this->route('product')));

        $existing = Product::resolveBySlugOrAlias($slug);

        return $this->baseRules($existing);
    }
}
