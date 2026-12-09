import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginForm } from '../components/LoginForm';
import { api } from '../api/client';
import { useShop } from '../state/shop';

export function LoginPage() {
  const { signIn } = useShop();
  const navigate = useNavigate();
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);

  const handle = async (email: string, password: string) => {
    setLoading(true);
    setError(undefined);
    try {
      const { user, token } = await api.login(email, password);
      signIn(user, token);
      navigate('/products');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return <LoginForm onSubmit={handle} error={error} loading={loading} />;
}
