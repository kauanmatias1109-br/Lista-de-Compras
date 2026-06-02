import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { ShoppingCart } from 'lucide-react';

export function ResetPasswordCode() {
  const [code, setCode] = useState(['', '', '', '']);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([null, null, null, null]);
  const { verifyResetCode, resetEmail } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    // Focus on first input
    inputRefs.current[0]?.focus();

    // Redirect if no email in context
    if (!resetEmail) {
      navigate('/');
    }
  }, [resetEmail, navigate]);

  const handleInputChange = (index: number, value: string) => {
    // Only allow digits
    if (!/^\d*$/.test(value)) return;
    
    // Only allow one character
    const newValue = value.slice(-1);
    const newCode = [...code];
    newCode[index] = newValue;
    setCode(newCode);

    // Move to next input if digit entered
    if (newValue && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    // Handle arrow keys
    if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === 'ArrowRight' && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }

    // Handle Enter
    if (e.key === 'Enter' && code.every(digit => digit !== '')) {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    const fullCode = code.join('');

    if (fullCode.length !== 4) {
      setError('Código incompleto');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const isValid = await verifyResetCode(fullCode);

      if (!isValid) {
        setError('Código inválido');
        setCode(['', '', '', '']);
        inputRefs.current[0]?.focus();
        setLoading(false);
        return;
      }

      toast({
        title: 'Sucesso!',
        description: 'Código validado. Defina sua nova senha.',
      });

      navigate('/set-new-password');
    } catch (err: any) {
      setError(err.message || 'Erro ao validar código');
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    setLoading(true);
    try {
      // Resend code logic would go here
      toast({
        title: 'Código reenviado',
        description: 'Verifique seu email para o novo código',
      });
    } catch (err: any) {
      setError('Erro ao reenviar código');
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
          <CardTitle className="text-2xl font-bold">Verificar Código</CardTitle>
          <CardDescription>
            Digite o código de 4 dígitos enviado para {resetEmail}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {error && (
            <div className="p-3 bg-red-950/90 border border-red-700 rounded-2xl text-red-200 text-sm">
              {error}
            </div>
          )}

          <div className="flex justify-center gap-3">
            {code.map((digit, index) => (
              <Input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleInputChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-16 h-16 text-center text-2xl font-bold text-violet-300 border-2 border-slate-700 bg-slate-900"
                placeholder="0"
              />
            ))}
          </div>

          <div className="text-center">
            <p className="text-sm text-slate-400">Não recebeu o código?</p>
            <Button
              variant="link"
              className="p-0 h-auto text-violet-300 hover:text-violet-100"
              onClick={handleResendCode}
              disabled={loading}
            >
              Reenviar código
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col space-y-2">
          <Button
            onClick={handleSubmit}
            className="w-full"
            disabled={loading || !code.every(digit => digit !== '')}
          >
            {loading ? 'Validando...' : 'Continuar'}
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate('/')}
          >
            Voltar
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
