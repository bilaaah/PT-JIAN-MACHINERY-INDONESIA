<?php

namespace App\Http\Requests\Product;

class StoreProductRequest extends ProductFormRequest
{
    /**
     * @return array<string, mixed>
     */
    public function rules(): array
    {
        return $this->baseRules();
    }
}
