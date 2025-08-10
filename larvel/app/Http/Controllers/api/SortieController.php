<?namespace App\Http\Controllers\api;

use App\Http\Controllers\Controller;
use App\Models\Sortie;
use Illuminate\Http\Request;

class SortieController extends Controller
{
    // Récupérer toutes les sorties
    public function index()
    {
        $sorties = Sortie::all();
        return response()->json($sorties, 200);
    }

    // Ajouter une nouvelle sortie
    public function store(Request $request)
    {
        // Valider la requête
        $validated = $request->validate([
            'ID' => 'required|string|max:8',
            'Name' => 'required|string|max:255',
            'Department' => 'nullable|string|max:255',
            'SortieTime' => 'required|date_format:Y-m-d H:i:s'
        ]);

        // Créer une nouvelle sortie
        $sortie = new Sortie();
        $sortie->ID = $validated['ID'];
        $sortie->Name = $validated['Name'];
        $sortie->Department = $validated['Department'] ?? null; // Valeur par défaut si non fourni
        $sortie->SortieTime = $validated['SortieTime'];
        $sortie->save();

        return response()->json($sortie, 201);
    }

    // Supprimer une sortie
    public function destroy($id)
    {
        $sortie = Sortie::find($id);

        if (!$sortie) {
            return response()->json(['message' => 'Sortie not found'], 404);
        }

        $sortie->delete();

        return response()->json(['message' => 'Sortie deleted successfully'], 200);
    }
}
