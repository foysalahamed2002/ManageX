<?php

namespace App\Http\Controllers\super;

use App\Http\Controllers\Controller;
use App\Models\Package;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PackageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $company = Package::orderBy('created_at','ASC')->get();

        return response()->json([
            'status' =>true,
            'data' => $company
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
            'title' => 'required',
            'monthlyFee' => 'required',
            'memberLimit' => 'required',
            'employeeLimit' =>'required',
            'accountLimit' => 'required'
        ]);

        if($validator->fails()){
            return response()->json([
                'status' =>false,
                'errors' =>$validator->errors()
            ]);

        }

        $model = new Package();
        $model->title = $request->title;
        $model->monthlyFee = $request->monthlyFee;
        $model->memberLimit = $request->memberLimit;
        $model->employeeLimit = $request->employeeLimit;
        $model->accountLimit = $request->accountLimit;
        $model->description = $request->description;
        $model->status = $request->status;
        $model->save();

        return response()->json([
            'status' =>true,
            'message' =>'Company added successfully!'
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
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
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
