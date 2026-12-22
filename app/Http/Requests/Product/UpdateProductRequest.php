<?php

namespace App\Http\Requests\Product;

use App\Models\Product;
use Illuminate\Validation\Rule;

class UpdateProductRequest extends ProductFormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        $product = $this->route('product');
        $productId = $product instanceof Product ? $product->id : $product;

        $rules = [];
        foreach ($this->baseRules() as $field => $fieldRules) {
            $rules[$field] = array_merge(['sometimes'], (array) $fieldRules);
        }

        $rules['slug'] = [
            'sometimes',
            'nullable',
            'string',
            'max:220',
            Rule::unique('products', 'slug')->ignore($productId),
            Rule::unique('product_slug_aliases', 'slug')->where(
                fn ($query) => $query->where('product_id', '!=', $productId)
            ),
        ];

        return $rules;
    }
}