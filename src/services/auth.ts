import { api } from './api';

export interface LoginData {
    email: string;
    password: string;
}

export interface User {
    id: number;
    arabic_name: string;
    english_name: string;
    email: string;
    role: string;
    language: string;
}

export interface AuthResponse {
    success: boolean;
    token: string;
    user: User;
    message?: string;
}

class AuthService {
    private tokenKey = 'token';
    private userKey = 'user';
    
    async login(loginData: LoginData): Promise<AuthResponse> {
        try {
            const response = await api.post<AuthResponse>('auth.php', loginData);
            
            if (response.success && response.token) {
                this.setToken(response.token);
                this.setUser(response.user);
            }
            
            return response;
        } catch (error: any) {
            return {
                success: false,
                token: '',
                user: {} as User,
                message: error.response?.data?.message || 'Login failed'
            };
        }
    }
    
    logout(): void {
        this.removeToken();
        this.removeUser();
    }
    
    isAuthenticated(): boolean {
        return !!this.getToken();
    }
    
    getCurrentUser(): User | null {
        const userStr = localStorage.getItem(this.userKey);
        return userStr ? JSON.parse(userStr) : null;
    }
    
    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }
    
    private setToken(token: string): void {
        localStorage.setItem(this.tokenKey, token);
    }
    
    private setUser(user: User): void {
        localStorage.setItem(this.userKey, JSON.stringify(user));
    }
    
    private removeToken(): void {
        localStorage.removeItem(this.tokenKey);
    }
    
    private removeUser(): void {
        localStorage.removeItem(this.userKey);
    }
}

export const authService = new AuthService();