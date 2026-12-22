<?php

namespace App\Policies;

use App\Models\Product;
use App\Models\User;

class ProductPolicy
{
    public function viewAny(?User $user): bool
    {
        return true;
    }

    public function view(?User $user, Product $product): bool
    {
        if ($product->status === Product::STATUS_PUBLISHED) {
            return true;
        }

        return $this->isAdmin($user);
    }

    public function create(User $user): bool
    {
        return $this->isAdmin($user);
    }

    public function update(User $user, Product $product): bool
    {
        return $this->isAdmin($user);
    }

    public function delete(User $user, Product $product): bool
    {
        return $this->isAdmin($user);
    }

    public function restore(User $user, Product $product): bool
    {
        return $this->isAdmin($user);
    }

    public function forceDelete(User $user, Product $product): bool
    {
        return $this->isAdmin($user);
    }

    private function isAdmin(?User $user): bool
    {
        if ($user === null) {
            return false;
        }

        if (method_exists($user, 'isAdmin')) {
            return (bool) $user->isAdmin();
        }

        $role = $user->role ?? $user->user_type ?? null;
        if (is_string($role) && in_array(strtolower($role), ['admin', 'super_admin', 'superadmin'], true)) {
            return true;
        }

        return (bool) ($user->is_admin ?? false);
    }
}