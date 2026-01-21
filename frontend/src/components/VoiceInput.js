import React, { useState } from 'react';

const VoiceInput = () => {
    const [transcript, setTranscript] = useState('');

    const handleVoiceInput = () => {
        const recognition = new window.webbkitSpeechRecognition();
        recognition.onresult = (event) => {
            setTranscript(event.results[0][0].transcript);
        };
        recognition.start();
    };

    return (
        <div>
            <button onclick={handleVoiceInput}>Speak</button>
            <p>{transcript}</p>
        </div>
    );
};

export default VoiceInput;