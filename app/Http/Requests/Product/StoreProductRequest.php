<?php

namespace App\Http\Requests\Product;

use Illuminate\Validation\Rule;

class StoreProductRequest extends ProductFormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return array_merge($this->baseRules(), [
            'slug' => [
                'nullable',
                'string',
                'max:220',
                Rule::unique('products', 'slug'),
                Rule::unique('product_slug_aliases', 'slug'),
            ],
        ]);
    }
}