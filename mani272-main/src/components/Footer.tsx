import logo from "@/assets/logo.png";

export const Footer = () => {
  return (
    <footer className="py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img 
              src={logo} 
              alt="Mani272 Logo" 
              className="w-7 h-7 rounded-full object-cover" 
            />
            <span className="font-medium text-cyan-400 tracking-widest">Ｍａｎｉ２７２</span>
          </div>
          
          <p className="text-sm text-muted-foreground">
            Developed By <span className="text-cyan-400 font-medium">Mani 272</span>
          </p>
          
          <p className="text-sm text-muted-foreground">
            © 2025 All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
};
