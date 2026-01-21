import React, { useState } from 'react';
import axios from 'axios';

const AppointmentForm = () => {
    const [command, setCommand] = useState('');
    const [response, setResponse] = useState('');

    const handleSubmit = async () => {
        const res = await axios.post('/appointments/process', { command });
        setResponse(res.data.response);
    };

    return (
        <div>
            <input
              type="text"
              value={command}
              onChange={(e) => setCommand(e.target.value)}
              placeholder="Enter command"
            />
            <button onClick={handleSubmit}>Submit</button>
            <p>{response}</p>
        </div>
    );
};

export default AppointmentForm