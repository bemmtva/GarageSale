import React from 'react';
import { useNavigate } from 'react-router-dom';

const LoginAs = () => {
    const navigate = useNavigate();

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h1>Choose Login Mode</h1>
            <button onClick={() => navigate('/login/buyer')} style={{ margin: '10px', padding: '10px 20px' }}>
                Login as Buyer
            </button>
            <button onClick={() => navigate('/login/seller')} style={{ margin: '10px', padding: '10px 20px' }}>
                Login as Seller
            </button>
        </div>
    );
};

export default LoginAs;