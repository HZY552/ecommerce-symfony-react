import React, { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
    children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const token = localStorage.getItem('token'); // 假设 JWT 存储在 localStorage

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // 如果有 token，渲染子组件
    return <>{children}</>;
};

export default ProtectedRoute;
