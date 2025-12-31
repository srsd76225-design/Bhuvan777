import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { 
  Shield,
  LogOut, 
  Plus,
  Trash2,
  Phone,
  MessageSquare,
  User,
  Key
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";

interface WhitelistEntry {
  id: string;
  phone_number: string;
  custom_message: string;
  custom_username: string;
  custom_password: string;
  created_at: string;
}

// Whitelist page credentials
const WHITELIST_USERNAME = "amaze";
const WHITELIST_PASSWORD = "papa";

export default function WhitelistPage() {
  const { user, isAdmin, isLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [entries, setEntries] = useState<WhitelistEntry[]>([]);
  const [entriesLoading, setEntriesLoading] = useState(false);
  
  // Whitelist page login state
  const [isWhitelistAuthenticated, setIsWhitelistAuthenticated] = useState(false);
  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  
  // Add form state
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [newPhoneNumber, setNewPhoneNumber] = useState("");
  const [newMessage, setNewMessage] = useState("Tera bapp ka number ha ye to");
  const [newUsername, setNewUsername] = useState("amaze");
  const [newPassword, setNewPassword] = useState("top");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/auth");
    }
  }, [user, isLoading, navigate]);

  const handleWhitelistLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    
    if (loginUsername === WHITELIST_USERNAME && loginPassword === WHITELIST_PASSWORD) {
      setIsWhitelistAuthenticated(true);
      toast({
        title: "Access Granted",
        description: "Welcome to Whitelist Manager",
      });
    } else {
      setLoginError("Invalid username or password");
      toast({
        title: "Access Denied",
        description: "Invalid credentials",
        variant: "destructive",
      });
    }
  };

  useEffect(() => {
    if (isWhitelistAuthenticated) {
      fetchEntries();
    }
  }, [isWhitelistAuthenticated]);

  const fetchEntries = async () => {
    setEntriesLoading(true);
    try {
      const { data, error } = await supabase
        .from("whitelist_numbers")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setEntries(data || []);
    } catch (error) {
      console.error("Error fetching whitelist:", error);
      toast({
        title: "Error",
        description: "Failed to fetch whitelist entries",
        variant: "destructive",
      });
    }
    setEntriesLoading(false);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/auth");
  };

  const handleAddEntry = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newPhoneNumber.trim()) {
      toast({
        title: "Error",
        description: "Please enter a phone number",
        variant: "destructive",
      });
      return;
    }

    setAdding(true);
    
    try {
      const { error } = await supabase
        .from("whitelist_numbers")
        .insert({
          phone_number: newPhoneNumber.trim(),
          custom_message: newMessage,
          custom_username: newUsername,
          custom_password: newPassword,
          created_by: user?.id,
        });

      if (error) throw error;

      toast({
        title: "Success",
        description: "Whitelist entry added successfully",
      });
      
      setAddDialogOpen(false);
      setNewPhoneNumber("");
      setNewMessage("Tera bapp ka number ha ye to");
      setNewUsername("amaze");
      setNewPassword("top");
      fetchEntries();
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Failed to add entry";
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    }
    
    setAdding(false);
  };

  const handleDeleteEntry = async (id: string) => {
    try {
      const { error } = await supabase
        .from("whitelist_numbers")
        .delete()
        .eq("id", id);

      if (error) throw error;

      toast({
        title: "Success",
        description: "Entry deleted successfully",
      });
      fetchEntries();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete entry",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Show whitelist login page if not authenticated
  if (!isWhitelistAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <Card className="w-full max-w-md border-orange-500/30">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mb-4">
              <Shield className="w-8 h-8 text-orange-500" />
            </div>
            <CardTitle className="text-2xl">Whitelist Access</CardTitle>
            <CardDescription>Enter credentials to access whitelist manager</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleWhitelistLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="wl-username" className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Username
                </Label>
                <Input
                  id="wl-username"
                  type="text"
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  placeholder="Enter username"
                  className="h-12"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="wl-password" className="flex items-center gap-2">
                  <Key className="w-4 h-4" />
                  Password
                </Label>
                <Input
                  id="wl-password"
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter password"
                  className="h-12"
                  required
                />
              </div>
              {loginError && (
                <p className="text-red-500 text-sm text-center">{loginError}</p>
              )}
              <Button
                type="submit"
                className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-medium"
              >
                Login to Whitelist
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={() => navigate("/")}
              >
                Back to Home
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-500/10 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <h1 className="font-bold text-lg">Whitelist Manager</h1>
              <p className="text-xs text-muted-foreground">Admin Only</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => navigate("/admin")}>
              Back to Admin
            </Button>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-orange-500" />
                Whitelist Numbers
              </CardTitle>
              <CardDescription>
                Numbers that show custom response in Number Info
              </CardDescription>
            </div>
            <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Number
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Add Whitelist Number</DialogTitle>
                  <DialogDescription>
                    When this number is searched, it will show custom response
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleAddEntry} className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone-number" className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      Phone Number
                    </Label>
                    <Input 
                      id="phone-number"
                      value={newPhoneNumber} 
                      onChange={(e) => setNewPhoneNumber(e.target.value)}
                      placeholder="Enter phone number"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="custom-message" className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4" />
                      Custom Message
                    </Label>
                    <Textarea 
                      id="custom-message"
                      value={newMessage} 
                      onChange={(e) => setNewMessage(e.target.value)}
                      placeholder="Custom message to display"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="custom-username" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Custom Username
                    </Label>
                    <Input 
                      id="custom-username"
                      value={newUsername} 
                      onChange={(e) => setNewUsername(e.target.value)}
                      placeholder="Custom username"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="custom-password" className="flex items-center gap-2">
                      <Key className="w-4 h-4" />
                      Custom Password
                    </Label>
                    <Input 
                      id="custom-password"
                      value={newPassword} 
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Custom password"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setAddDialogOpen(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      disabled={adding}
                      className="bg-orange-500 hover:bg-orange-600"
                    >
                      {adding ? "Adding..." : "Add Entry"}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </CardHeader>
          <CardContent>
            {entriesLoading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-500"></div>
              </div>
            ) : entries.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No whitelist entries yet. Add one to get started.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Phone Number</TableHead>
                      <TableHead>Message</TableHead>
                      <TableHead>Username</TableHead>
                      <TableHead>Password</TableHead>
                      <TableHead className="w-[80px]">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {entries.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell className="font-mono text-orange-500 font-medium">
                          {entry.phone_number}
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate">
                          {entry.custom_message}
                        </TableCell>
                        <TableCell>{entry.custom_username}</TableCell>
                        <TableCell>{entry.custom_password}</TableCell>
                        <TableCell>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteEntry(entry.id)}
                            className="text-red-500 hover:text-red-600 hover:bg-red-500/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
