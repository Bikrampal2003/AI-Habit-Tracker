<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;

class TestMail extends Mailable
{
    public function build()
    {
        return $this->subject('AI Habit Tracker Test')
                    ->html('<h2>SMTP is working successfully 🎉</h2>');
    }
}