import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "../ui/card"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Checkbox } from "../ui/checkbox"

export const LoginTemplate = () => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 p-4">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
      
      <Card className="w-full max-w-md z-10 glass-panel border-white/20">
        <CardHeader className="space-y-2 text-center pb-8 border-b-0">
          <div className="mx-auto bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mb-4 border border-white/20">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M12 2L2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>
          </div>
          <CardTitle className="text-3xl font-bold text-white tracking-tight">Welcome back</CardTitle>
          <CardDescription className="text-gray-300">Enter your credentials to access your account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-200">Email address</label>
            <Input type="email" placeholder="name@company.com" className="bg-white/5 border-white/10 text-white placeholder:text-gray-400 focus-visible:ring-purple-500" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-gray-200">Password</label>
              <a href="#" className="text-sm text-purple-300 hover:text-purple-200 hover:underline">Forgot password?</a>
            </div>
            <Input type="password" placeholder="••••••••" className="bg-white/5 border-white/10 text-white placeholder:text-gray-400 focus-visible:ring-purple-500" />
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="remember" className="border-white/30 data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600" />
            <label htmlFor="remember" className="text-sm font-medium text-gray-300">Remember me for 30 days</label>
          </div>
          <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white border-0 shadow-[0_0_15px_rgba(147,51,234,0.3)]">
            Sign in
          </Button>
        </CardContent>
        <CardFooter className="flex justify-center border-t border-white/10 pt-6">
          <p className="text-sm text-gray-400">Don't have an account? <a href="#" className="text-purple-300 hover:text-purple-200 font-medium">Sign up</a></p>
        </CardFooter>
      </Card>
    </div>
  )
}
