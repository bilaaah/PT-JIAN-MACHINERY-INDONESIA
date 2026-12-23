<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin \App\Models\Product
 */
class ProductResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $base = $this->resource->toFrontendArray();

        return [
            ...$base,
            'model_code' => $this->model_code,
            'description' => $base['desc'],
            'specifications' => $base['specs'],
            'category_detail' => new CategoryResource($this->whenLoaded('category')),
            'aliases' => $this->whenLoaded(
                'aliases',
                fn () => $this->aliases->pluck('alias')->values()->all()
            ),
        ];
    }
}
