<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;

class ContactController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        \Log::info('Contact form submission received', [
            'data' => $request->all(),
            'headers' => $request->headers->all()
        ]);

        $validated = $request->validate([
            'nama_lengkap' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subjek' => 'required|string|max:255',
            'pesan' => 'required|string|max:5000',
        ]);

        $message = ContactMessage::create($validated);
        
        \Log::info('Contact message created', ['id' => $message->id]);

        return back()->with('success', 'Pesan Anda telah berhasil dikirim. Terima kasih!');
    }
}