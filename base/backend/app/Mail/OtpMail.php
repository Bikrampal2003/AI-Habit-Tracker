<?php

namespace App\Mail;

use Illuminate\Mail\Mailable;

class OtpMail extends Mailable
{
    public $otp;

    public function __construct($otp)
    {
        $this->otp = $otp;
    }

    public function build()
    {
        return $this->subject('Your Verification OTP')
                    ->html("
                        <h2>AI Habit Tracker</h2>
                        <p>Your OTP is:</p>
                        <h1>{$this->otp}</h1>
                        <p>This OTP expires in 10 minutes.</p>
                    ");
    }
}