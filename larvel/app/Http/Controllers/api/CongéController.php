<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Congé;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Response;
use App\Http\Requests\CongéStoreRequest;

class CongéController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $congé = Congé::all(); // Récupération de tous les employés depuis la base de données
        return response()->json([
                'status'=>200, 'congé'=>$congé,

            ]
        );
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //.
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(CongéStoreRequest $request)
    {
        $validatedData = $request->validated(); // Obtenez les données validées à partir de la requête

        $congé = Congé::create([
            'ID' => $validatedData['ID'],
            'Name' => $validatedData['Name'],
            'Department' => $validatedData['Department'],
        ]);

        // Faites quelque chose avec l'objet $congé créé, par exemple, retournez une réponse JSON
        return response()->json([
            'message' => 'Congé created successfully',
            'congé' => $congé,
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $congé = Congé::find($id);

        if ($congé) {
            return response()->json([
                'status' => 200,
                'congé' => $congé,
            ]);
        } else {
            return response()->json([
                'status' => 404,
                'message' => 'Congé not found',
            ]);
        }
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(CongéStoreRequest $request, string $id)
    {
        try {
            $congé = Congé::find($id);

            if (!$congé) {
                return Response::json(['message' => 'Congé not found'], 404);
            }

            $validatedData = $request->validated();

            $congé->ID = $validatedData['ID'];
            $congé->Name = $validatedData['Name'];
            $congé->Department = $validatedData['Department'];
            $congé->save();

            return Response::json(['message' => 'Congé mis à jour'], 200);

        } catch (\Exception $e) {
            return Response::json(['message' => 'Something went wrong'], 500);
        }
        }




    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $congé= Congé::find($id);

        if(!$congé){
            return response()->json([
                'message'=>'congé not found'
            ],404);
        }
        $congé->delete();
        return response()->json([
            'message'=>'Congé annulé'
        ]);
    }
}
