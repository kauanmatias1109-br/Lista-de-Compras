import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { ShoppingCart } from 'lucide-react';

export function Login() {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signIn, signUp, generateAndSendResetCode } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const resetForm = () => {
    setEmail('');
    setUsername('');
    setPassword('');
    setConfirmPassword('');
  };

  useEffect(() => {
    resetForm();
  }, []);

  const handleToggleSignUp = () => {
    setIsSignUp((value) => !value);
    setIsResetPassword(false);
    resetForm();
  };

  const handleToggleResetPassword = () => {
    setIsResetPassword((value) => !value);
    setIsSignUp(false);
    resetForm();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isResetPassword) {
        await generateAndSendResetCode(email);
        toast({
          title: 'Email enviado!',
          description: 'Verifique sua caixa de entrada para o código de 4 dígitos.',
        });
        navigate('/reset-password-code');
      } else if (isSignUp) {
        if (password !== confirmPassword) {
          toast({
            variant: 'destructive',
            title: 'Erro',
            description: 'As senhas não coincidem.',
          });
          return;
        }

        await signUp(email, password, username);
        toast({
          title: 'Conta criada!',
          description: 'Sua conta foi criada com sucesso.',
        });
        setIsSignUp(false);
        resetForm();
      } else {
        await signIn(email, password);
        toast({
          title: 'Login realizado!',
          description: 'Bem-vindo de volta!',
        });
      }
    } catch (error: any) {
      const description =
        error?.message === 'Failed to fetch'
          ? 'Não foi possível conectar ao servidor. Verifique sua conexão ou as configurações do Supabase.'
          : error?.message || 'Ocorreu um erro. Tente novamente.';

      toast({
        variant: 'destructive',
        title: 'Erro',
        description,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(124,58,246,0.18),_transparent_30%),linear-gradient(180deg,#02040c_0%,#120628_100%)] p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-violet-600 p-3 rounded-full shadow-lg shadow-violet-500/20">
              <ShoppingCart className="h-8 w-8 text-white" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">
            {isResetPassword ? 'Recuperar Senha' : isSignUp ? 'Criar Conta' : 'Lista de Compras'}
          </CardTitle>
          <CardDescription>
            {isResetPassword
              ? 'Digite seu email para receber instruções'
              : isSignUp
              ? 'Crie sua conta para começar'
              : 'Faça login para gerenciar suas compras'}
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit} autoComplete="off">
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                name="email"
                autoComplete="off"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {isSignUp && !isResetPassword && (
              <div className="space-y-2">
                <Label htmlFor="username">Nome de usuário</Label>
                <Input
                  id="username"
                  type="text"
                  placeholder="Digite seu nome de usuário"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required={isSignUp}
                />
              </div>
            )}

            {!isResetPassword && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <Input
                    id="password"
                    name="password"
                    autoComplete="new-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={6}
                  />
                </div>
                {isSignUp && (
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirmar senha</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Repita sua senha"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required={isSignUp}
                      minLength={6}
                    />
                  </div>
                )}
              </>
            )}
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Carregando...' : isResetPassword ? 'Enviar Email' : isSignUp ? 'Criar Conta' : 'Entrar'}
            </Button>
            <div className="flex flex-col space-y-2 text-sm text-center w-full">
              {!isResetPassword && (
                <button
                  type="button"
                  onClick={handleToggleSignUp}
                  className="text-violet-300 hover:text-violet-100 hover:underline"
                >
                  {isSignUp ? 'Já tem uma conta? Faça login' : 'Não tem conta? Cadastre-se'}
                </button>
              )}
              <button
                type="button"
                onClick={handleToggleResetPassword}
                className="text-violet-300 hover:text-violet-100 hover:underline"
              >
                {isResetPassword ? 'Voltar ao login' : 'Esqueceu sua senha?'}
              </button>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
