<?php

namespace App\Http\Controllers\super;

use App\Http\Controllers\Controller;
use App\Models\Notice;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NoticeController extends Controller
{
    public function index()
    {
        $Notice = Notice::orderBy('id','ASC')->get();

        return response()->json([
            'status' =>true,
            'data' => $Notice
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
        ]);

        if($validator->fails()){
            return response()->json([
                'status' =>false,
                'errors' =>$validator->errors()
            ]);

        }

        $model = new Notice();
        $model->title = $request->title;
        $model->description = $request->description;
        $model->status = $request->status;
        $model->companyId = $request->companyId;
        $model->save();

        return response()->json([
            'status' =>true,
            'message' =>'Notice added successfully!'
        ]);
    }

    /**
     * Display the specified resource.
     */
    public function show($id)
    {
    $Notice = Notice::find($id);
    if ($Notice == null) {
        return response()->json([
            'status' => false,
            'message' => 'Notice not found!'
        ]);
    }

    return response()->json([
        'status' => true,
        'data' => $Notice,
    ]);

    }

    public function update(Request $request, $id)
{
    $Notice = Notice::find($id);

    if ($Notice == null) {
        return response()->json([
            'status' => false,
            'message' => 'Notice not found!'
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

    $Notice->title = $request->title;
    $Notice->description = $request->description;
    $Notice->status = $request->status;
    $Notice->save();

    return response()->json([
        'status' => true,
        'message' => 'Notice updated successfully!'
    ]);
}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $Notice = Notice::find($id);
        if ($Notice == null) {
            return response()->json([
                'status' => false,
                'message' => 'Notice not found!'
            ]);
        }

        $Notice->delete();
    
        return response()->json([
            'status' => true,
            'message' => 'Notice delete successfully!'
            
        ]);
    }
}
