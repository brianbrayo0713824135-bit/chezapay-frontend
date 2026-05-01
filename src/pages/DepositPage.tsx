import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Smartphone, 
  Copy, 
  CheckCircle2, 
  AlertCircle, 
  MessageSquare,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../lib/store';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { toast } from 'sonner';

export function DepositPage() {
  const { addDeposit } = useStore();
  const navigate = useNavigate();
  const [amount, setAmount] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [step, setStep] = useState(1);

  const adminNumber = "0712 345 678";

  const handleCopy = async (text: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        toast.success('Copied to clipboard!');
      } else {
        // Fallback for non-secure contexts or blocked permissions
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
          const successful = document.execCommand('copy');
          if (successful) {
            toast.success('Copied to clipboard!');
          } else {
            toast.error('Failed to copy. Please copy manually.');
          }
        } catch (err) {
          toast.error('Failed to copy. Please copy manually.');
        }
        document.body.removeChild(textArea);
      }
    } catch (err) {
      console.error('Clipboard error:', err);
      toast.error('Failed to copy. Please copy manually.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !code) return toast.error('Please fill in all fields');
    if (code.length < 10) return toast.error('Invalid M-Pesa Transaction Code');
    
    addDeposit(parseFloat(amount), code.toUpperCase());
    setStep(3);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-white">Manual Deposit</h1>
        <p className="text-slate-400">Fast and secure deposits via M-Pesa Send Money</p>
      </div>

      <div className="flex gap-2 p-1 bg-slate-900 rounded-2xl border border-slate-800">
         {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={`flex-1 flex items-center justify-center py-2 rounded-xl text-xs font-bold transition-all ${step === s ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500'}`}
            >
               STEP {s}
            </div>
         ))}
      </div>

      {step === 1 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
           <Card className="p-8 bg-slate-900 border-slate-800 space-y-8">
              <div className="flex items-center gap-6 p-6 bg-emerald-500/10 rounded-3xl border border-emerald-500/20">
                 <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-slate-900 flex-shrink-0">
                    <Smartphone size={32} />
                 </div>
                 <div>
                    <h3 className="text-xl font-bold text-white mb-1">M-Pesa Instructions</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">Follow these steps carefully to ensure your wallet is credited instantly.</p>
                 </div>
              </div>

              <div className="space-y-6">
                 <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-emerald-500 font-bold flex-shrink-0">1</div>
                    <div className="flex-1">
                       <p className="text-white font-medium">Open M-Pesa on your phone</p>
                       <p className="text-sm text-slate-500">Go to Send Money menu</p>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-emerald-500 font-bold flex-shrink-0">2</div>
                    <div className="flex-1">
                       <p className="text-white font-medium">Enter Admin Mobile Number</p>
                       <div className="mt-2 flex items-center justify-between p-3 bg-slate-800 rounded-xl border border-slate-700">
                          <p className="text-emerald-500 font-mono font-bold text-lg">{adminNumber}</p>
                          <button onClick={() => handleCopy(adminNumber.replace(/\\s/g, ''))} className="p-2 text-slate-400 hover:text-white">
                             <Copy size={20} />
                          </button>
                       </div>
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-emerald-500 font-bold flex-shrink-0">3</div>
                    <div className="flex-1">
                       <p className="text-white font-medium">Complete the transaction</p>
                       <p className="text-sm text-slate-500">Enter the amount and your M-Pesa PIN.</p>
                    </div>
                 </div>
              </div>

              <Button 
                onClick={() => setStep(2)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white h-14 rounded-2xl font-bold text-lg"
              >
                 I HAVE SENT THE MONEY <ArrowRight className="ml-2" />
              </Button>
           </Card>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
           <Card className="p-8 bg-slate-900 border-slate-800 space-y-8">
              <div className="text-center">
                 <h3 className="text-2xl font-bold text-white mb-2">Submit Details</h3>
                 <p className="text-slate-400">Enter the transaction code from your M-Pesa message</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Amount Sent (KES)</label>
                    <Input 
                      type="number"
                      placeholder="e.g. 500"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="bg-slate-800 border-slate-700 h-14 text-white font-bold text-lg" 
                    />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest px-1">Transaction Code</label>
                    <Input 
                      placeholder="e.g. QWE123XYZ"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      className="bg-slate-800 border-slate-700 h-14 text-white font-mono text-lg uppercase" 
                    />
                    <p className="text-[10px] text-slate-500 flex items-center gap-1 mt-1">
                       <AlertCircle size={12} /> Make sure the code is exactly as shown in your SMS
                    </p>
                 </div>
                 <div className="flex gap-3">
                    <Button type="button" variant="ghost" onClick={() => setStep(1)} className="flex-1 h-14 text-slate-400">
                       Back
                    </Button>
                    <Button type="submit" className="flex-[2] h-14 bg-emerald-600 hover:bg-emerald-700 text-white font-bold">
                       VERIFY DEPOSIT
                    </Button>
                 </div>
              </form>
           </Card>
        </motion.div>
      )}

      {step === 3 && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
           <Card className="p-12 bg-slate-900 border-slate-800 space-y-6 flex flex-col items-center">
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-500 mb-4">
                 <CheckCircle2 size={48} />
              </div>
              <h3 className="text-3xl font-bold text-white">Submitted!</h3>
              <p className="text-slate-400 max-w-sm">
                 We've received your request for <span className="text-emerald-500 font-bold">KES {amount}</span>. 
                 Our system is automatically scanning for your SMS.
              </p>
              
              <div className="w-full p-4 bg-slate-800/50 rounded-2xl border border-slate-700 flex items-center gap-4 text-left">
                 <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center text-slate-900">
                    <MessageSquare size={18} />
                 </div>
                 <div>
                    <p className="text-sm font-bold text-white">WhatsApp Notifications</p>
                    <p className="text-[10px] text-slate-500">We'll alert you via WhatsApp once approved.</p>
                 </div>
              </div>

              <div className="flex flex-col gap-3 w-full pt-4">
                 <Button onClick={() => navigate('/')} className="bg-emerald-600 hover:bg-emerald-700 h-12 rounded-xl">
                    GO TO DASHBOARD
                 </Button>
                 <Button variant="ghost" onClick={() => setStep(1)} className="text-slate-500 h-12">
                    Make Another Deposit
                 </Button>
              </div>
              
              <div className="flex items-center gap-2 text-[10px] text-slate-600 uppercase tracking-widest pt-4">
                 <ShieldCheck size={12} /> Securely processed by Chezapay
              </div>
           </Card>
        </motion.div>
      )}
    </div>
  );
}