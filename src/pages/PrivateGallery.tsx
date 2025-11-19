import { useState } from "react";
import { Bell, Grid3x3, List, Image, Video, Clock, Filter, LogOut } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface GalleryItem {
  id: string;
  type: 'image' | 'video' | 'processing';
  thumbnail?: string;
  createdAt: Date;
}

const PrivateGallery = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [items] = useState<GalleryItem[]>([
    // Simulação de item em processamento
    { id: '1', type: 'processing', createdAt: new Date() }
  ]);
  const { logout, userEmail } = useAuth();

  const processingCount = items.filter(item => item.type === 'processing').length;
  const imageCount = items.filter(item => item.type === 'image').length;
  const videoCount = items.filter(item => item.type === 'video').length;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        
        <div className="flex-1 flex flex-col">
          {/* Top header */}
          <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
            <SidebarTrigger />
            
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-smooth">
                <Bell className="w-5 h-5" />
              </button>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white font-bold hover:opacity-80 transition-smooth cursor-pointer">
                    {userEmail?.charAt(0).toUpperCase() || "U"}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem disabled className="text-xs text-muted-foreground">
                    {userEmail}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-destructive cursor-pointer">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Main content */}
          <main className="flex-1 p-8 gradient-bg">
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Title */}
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">Galeria Privada</h1>
                <p className="text-muted-foreground">
                  Suas imagens geradas de forma privada e segura
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                        <Image className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Imagens</p>
                        <p className="text-2xl font-bold text-foreground">{imageCount}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                        <Video className="w-6 h-6 text-secondary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Vídeos</p>
                        <p className="text-2xl font-bold text-foreground">{videoCount}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                        <Clock className="w-6 h-6 text-yellow-500" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Processando</p>
                        <p className="text-2xl font-bold text-foreground">{processingCount}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center">
                        <Filter className="w-6 h-6 text-purple-500" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Plano Watermark</p>
                        <p className="text-xl font-bold text-foreground">Inativo</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Toolbar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Button
                    variant={viewMode === 'grid' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                    className="gap-2"
                  >
                    <Grid3x3 className="w-4 h-4" />
                    Grid
                  </Button>
                  <Button
                    variant={viewMode === 'list' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode('list')}
                    className="gap-2"
                  >
                    <List className="w-4 h-4" />
                    Lista
                  </Button>
                </div>

                <div className="flex items-center gap-2">
                  <Input 
                    placeholder="Buscar..." 
                    className="w-48"
                  />
                  <Select defaultValue="todos">
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="imagens">Imagens</SelectItem>
                      <SelectItem value="videos">Vídeos</SelectItem>
                      <SelectItem value="processando">Processando</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select defaultValue="mais-recentes">
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mais-recentes">Mais recentes</SelectItem>
                      <SelectItem value="mais-antigos">Mais antigos</SelectItem>
                      <SelectItem value="nome">Por nome</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Gallery Content */}
              {items.length === 0 ? (
                <Card className="bg-card/30 backdrop-blur-sm border-border">
                  <CardContent className="p-16">
                    <div className="flex flex-col items-center justify-center text-center space-y-4">
                      <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
                        <Image className="w-10 h-10 text-muted-foreground" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-xl font-semibold text-foreground">
                          Nenhuma imagem encontrada
                        </h3>
                        <p className="text-muted-foreground max-w-md">
                          Você ainda não gerou nenhuma imagem ou não tem o plano de galeria privada ativo.
                        </p>
                      </div>
                      <Button className="gradient-primary text-white">
                        <Clock className="w-4 h-4 mr-2" />
                        Atualizar Galeria
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4' : 'space-y-4'}>
                  {items.map((item) => (
                    <Card key={item.id} className="bg-card/50 backdrop-blur-sm border-border overflow-hidden group">
                      <div className="relative aspect-video bg-muted">
                        {item.type === 'processing' && (
                          <div className="absolute inset-0 flex items-center justify-center backdrop-blur-md">
                            <div className="text-center space-y-4">
                              <div className="w-16 h-16 mx-auto rounded-full border-4 border-primary border-t-transparent animate-spin" />
                              <p className="text-sm text-foreground font-medium">Processando...</p>
                            </div>
                          </div>
                        )}
                      </div>
                      {viewMode === 'list' && (
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-foreground">Item #{item.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {item.createdAt.toLocaleDateString()}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              {item.type === 'processing' && (
                                <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-500 text-xs font-medium">
                                  Processando
                                </span>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default PrivateGallery;
