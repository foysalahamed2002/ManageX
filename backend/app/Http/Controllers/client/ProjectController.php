<?php

namespace App\Http\Controllers\client;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Project;
use DB;
use DataTables;
use Illuminate\Support\Facades\Validator;

class ProjectController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $project = Project::orderBy('created_at','ASC')->get();
        $project=DB::table('projects')->leftJoin('companies','projects.companyId','companies.id')
                ->select('projects.*','companies.name as company_name')->get();

        return response()->json([
            'status' =>true,
            'data' => $project
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(),[
            'companyId' => 'required|integer',
            'startDate' => 'required|date',
            'title' => 'required',
        ]);

        if($validator->fails()){
            return response()->json([
                'status' =>false,
                'errors' =>$validator->errors()
            ]);
        }

        $model = new Project(); 
        $model->companyId  = $request->companyId; 
        $model->title  = $request->title;
        $model->startDate  = $request->startDate; 
        $model->budget  = $request->budget;
        $model->incomeHeads  = $request->incomeHeads;
        $model->expenseHeads  = $request->expenseHeads;
        $model->description  = $request->description;
        $model->status  = $request->status; 
        $model->save();

        return response()->json([
            'status' =>true,
            'message' =>'Project added successfully!'
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $project = Project::find($id);
        if ($project == null) {
            return response()->json([
                'status' => false,
                'message' => 'Project not found!'
            ]);
        }
        return response()->json([
            'status' => true,
            'data' => $project,
        ]);
    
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
    // public function update(Request $request, string $id)
    // {
    //     $project = Project::find($id);
    
    //     if ($project == null) {
    //         return response()->json([
    //             'status' => false,
    //             'message' => 'Project not found!'
    //         ]);
    //     }
    
    //     $validator = Validator::make($request->all(),[
    //         'companyId' => 'required|integer',
    //         'startDate' => 'required|date',
    //         'title' => 'required',
    //     ]);
    
    //     if ($validator->fails()) {
    //         return response()->json([
    //             'status' => false,
    //             'errors' => $validator->errors()
    //         ]);
    //     }
    
    //     $project->companyId  = $request->companyId; 
    //     $project->title  = $request->title;
    //     $project->startDate  = $request->startDate; 
    //     $project->budget  = $request->budget;
    //     $project->incomeHeads  = $request->incomeHeads;
    //     $project->expenseHeads  = $request->expenseHeads;
    //     $project->description  = $request->description;
    //     $project->status  = $request->status; 
    //     $project->save();
    
    //     return response()->json([
    //         'status' => true,
    //         'message' => 'Project updated successfully!'
    //     ]);
    // }
    public function update(Request $request, string $id)
{
    $project = Project::find($id);

    if ($project == null) {
        return response()->json([
            'status' => false,
            'message' => 'Project not found!'
        ]);
    }

   
    $validator = Validator::make($request->all(), [
        'title' => 'required',
    ]);

    if ($validator->fails()) {
        return response()->json([
            'status' => false,
            'errors' => $validator->errors()
        ]);
    }

    // Update fields only if they exist in the request
    if ($request->has('companyId')) {
        $project->companyId = $request->companyId;
    }

    if ($request->has('title')) {
        $project->title = $request->title;
    }

    if ($request->has('startDate')) {
        $project->startDate = $request->startDate;
    }

    if ($request->has('budget')) {
        $project->budget = $request->budget;
    }

    if ($request->has('incomeHeads')) {
        $project->incomeHeads = $request->incomeHeads;
    }

    if ($request->has('expenseHeads')) {
        $project->expenseHeads = $request->expenseHeads;
    }

    if ($request->has('description')) {
        $project->description = $request->description;
    }

    if ($request->has('status')) {
        $project->status = $request->status;
    }

    $project->save();

    return response()->json([
        'status' => true,
        'message' => 'Project updated successfully!'
    ]);
}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
