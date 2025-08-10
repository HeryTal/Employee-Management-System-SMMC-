<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class CongéStoreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'ID' => 'required|string|max:258',
            'Name' => 'required|string|max:250',
            'Department' => 'required|string|max:500',
        ];
    }

    public function messages()
    {
        return [
            'ID.required' => 'ID is required',
            'Name.required' => 'Name is required',
            'Department.required' => 'Department is required',
        ];
    }
}
