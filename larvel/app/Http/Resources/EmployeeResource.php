<?php
namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EmployeeResource extends JsonResource

{
/**
* Transform the resource into an array.
*
* @param  Request  $request
* @return array<string, mixed>
*/
public function toArray($request): array
{
// Vous pouvez personnaliser les données renvoyées ici
return [
'id' => $this->id,
'name' => $this->name,
'department' => $this->department,
// Ajoutez d'autres attributs selon vos besoins
];
}
}

