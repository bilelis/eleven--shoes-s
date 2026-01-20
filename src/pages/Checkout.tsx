import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useCart } from "@/context/CartContext";
import MainLayout from "@/components/layout/MainLayout";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, CreditCard, ArrowLeft, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const governorates = [
    "Ariana", "Béja", "Ben Arous", "Bizerte", "Gabès", "Gafsa",
    "Jendouba", "Kairouan", "Kasserine", "Kébili", "Le Kef", "Mahdia",
    "La Manouba", "Médenine", "Monastir", "Nabeul", "Sfax", "Sidi Bouzid",
    "Siliana", "Sousse", "Tataouine", "Tozeur", "Tunis", "Zaghouan"
];

const formSchema = z.object({
    lastName: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),
    firstName: z.string().min(2, "Le prénom doit contenir au moins 2 caractères"),
    email: z.string().email("Veuillez entrer une adresse email valide"),
    phone: z.string()
        .min(8, "Le numéro doit contenir au moins 8 chiffres")
        .max(12, "Numéro invalide")
        .regex(/^[0-9+ ]+$/, "Le numéro ne doit contenir que des chiffres"),
    governorate: z.string({ required_error: "Veuillez sélectionner un gouvernorat" }),
    address: z.string().min(5, "L'adresse complète est requise (min 5 caractères)"),
    paymentMethod: z.enum(["cod"], {
        required_error: "Veuillez sélectionner un mode de paiement",
    }),
});

const Checkout = () => {
    const { items, totalPrice, clearCart } = useCart();
    const navigate = useNavigate();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState<{ id: string } | null>(null);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            lastName: "",
            firstName: "",
            email: "",
            phone: "",
            address: "",
            paymentMethod: "cod",
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        if (items.length === 0) {
            toast.error("Votre panier est vide");
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    items,
                    totalPrice,
                    customer: values,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.error?.message || "Erreur lors de l'envoi");
            }

            setOrderSuccess({ id: result.orderId });
            clearCart();
        } catch (error: any) {
            console.error("Checkout submission error:", error);
            toast.error("Échec de la commande", {
                description: "Une erreur est survenue. Veuillez vérifier votre connexion ou réessayer."
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    if (items.length === 0) {
        return (
            <MainLayout>
                <div className="flex-1 flex flex-col items-center justify-center py-32 px-4 text-center">
                    <div className="w-20 h-20 rounded-full bg-secondary/30 flex items-center justify-center mb-6">
                        <CreditCard className="w-10 h-10 text-muted-foreground/30" />
                    </div>
                    <h2 className="font-serif text-3xl mb-4">Votre panier est vide</h2>
                    <p className="text-muted-foreground mb-8 max-w-sm">Vous n'avez pas encore ajouté de pièces à votre panier.</p>
                    <Button onClick={() => navigate("/shop")} variant="hero" className="rounded-full px-10">
                        Explorer la boutique
                    </Button>
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <main className="py-12 md:py-24 bg-cream/20">
                <div className="container mx-auto px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="flex items-center gap-4 mb-10">
                            <Button variant="ghost" size="icon" asChild className="rounded-full" disabled={isSubmitting}>
                                <Link to="/shop"><ArrowLeft className="w-5 h-5" /></Link>
                            </Button>
                            <div>
                                <p className="text-primary font-bold tracking-[0.2em] uppercase text-[10px] mb-1">Finalisation</p>
                                <h1 className="font-serif text-3xl md:text-5xl font-semibold">Commande</h1>
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-12 gap-12 items-start">
                            {/* Left Side: Form */}
                            <div className="lg:col-span-7 space-y-8">
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-border/50 shadow-elegant"
                                >
                                    <div className="flex items-center gap-3 mb-8">
                                        <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center">
                                            <Truck className="w-5 h-5 text-primary" />
                                        </div>
                                        <h2 className="font-serif text-2xl font-semibold">Informations de Livraison</h2>
                                    </div>

                                    <Form {...form}>
                                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                            <div className="grid grid-cols-2 gap-6">
                                                <FormField
                                                    control={form.control}
                                                    name="lastName"
                                                    render={({ field }) => (
                                                        <FormItem className="space-y-2">
                                                            <FormLabel className="text-xs font-bold uppercase tracking-widest ml-1">Nom</FormLabel>
                                                            <FormControl>
                                                                <Input disabled={isSubmitting} placeholder="Nom" className="h-14 bg-secondary/20 border-transparent focus:bg-white transition-all rounded-xl" {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="firstName"
                                                    render={({ field }) => (
                                                        <FormItem className="space-y-2">
                                                            <FormLabel className="text-xs font-bold uppercase tracking-widest ml-1">Prénom</FormLabel>
                                                            <FormControl>
                                                                <Input disabled={isSubmitting} placeholder="Prénom" className="h-14 bg-secondary/20 border-transparent focus:bg-white transition-all rounded-xl" {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <FormField
                                                    control={form.control}
                                                    name="phone"
                                                    render={({ field }) => (
                                                        <FormItem className="space-y-2">
                                                            <FormLabel className="text-xs font-bold uppercase tracking-widest ml-1">Téléphone</FormLabel>
                                                            <FormControl>
                                                                <Input disabled={isSubmitting} placeholder="Numéro de téléphone (Tunisie)" className="h-14 bg-secondary/20 border-transparent focus:bg-white transition-all rounded-xl" {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />

                                                <FormField
                                                    control={form.control}
                                                    name="email"
                                                    render={({ field }) => (
                                                        <FormItem className="space-y-2">
                                                            <FormLabel className="text-xs font-bold uppercase tracking-widest ml-1">Email</FormLabel>
                                                            <FormControl>
                                                                <Input disabled={isSubmitting} placeholder="votre@email.com" className="h-14 bg-secondary/20 border-transparent focus:bg-white transition-all rounded-xl" {...field} />
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>

                                            <FormField
                                                control={form.control}
                                                name="governorate"
                                                render={({ field }) => (
                                                    <FormItem className="space-y-2">
                                                        <FormLabel className="text-xs font-bold uppercase tracking-widest ml-1">Gouvernorat</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isSubmitting}>
                                                            <FormControl>
                                                                <SelectTrigger className="h-14 bg-secondary/20 border-transparent focus:bg-white transition-all rounded-xl">
                                                                    <SelectValue placeholder="Sélectionnez" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {governorates.map((gov) => (
                                                                    <SelectItem key={gov} value={gov}>
                                                                        {gov}
                                                                    </SelectItem>
                                                                ))}
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <FormField
                                                control={form.control}
                                                name="address"
                                                render={({ field }) => (
                                                    <FormItem className="space-y-2">
                                                        <FormLabel className="text-xs font-bold uppercase tracking-widest ml-1">Adresse Complète</FormLabel>
                                                        <FormControl>
                                                            <Input disabled={isSubmitting} placeholder="Rue, Résidence, Appartement..." className="h-14 bg-secondary/20 border-transparent focus:bg-white transition-all rounded-xl" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />

                                            <div className="pt-8 mt-8 border-t border-border/50">
                                                <div className="flex items-center gap-3 mb-6">
                                                    <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center">
                                                        <CreditCard className="w-5 h-5 text-primary" />
                                                    </div>
                                                    <h2 className="font-serif text-2xl font-semibold">Mode de Paiement</h2>
                                                </div>
                                                <FormField
                                                    control={form.control}
                                                    name="paymentMethod"
                                                    render={({ field }) => (
                                                        <FormItem className="space-y-3">
                                                            <FormControl>
                                                                <RadioGroup
                                                                    onValueChange={field.onChange}
                                                                    defaultValue={field.value}
                                                                    className="flex flex-col space-y-3"
                                                                    disabled={isSubmitting}
                                                                >
                                                                    <FormItem className="flex items-center space-x-4 space-y-0 rounded-2xl border border-border/50 p-6 cursor-pointer hover:bg-secondary/20 transition-all">
                                                                        <FormControl>
                                                                            <RadioGroupItem value="cod" className="border-primary" />
                                                                        </FormControl>
                                                                        <div className="space-y-1">
                                                                            <FormLabel className="font-bold text-base cursor-pointer">
                                                                                Paiement à la livraison (COD)
                                                                            </FormLabel>
                                                                            <p className="text-sm text-muted-foreground font-serif italic">
                                                                                Réglez votre commande en espèces directement auprès du livreur à la réception.
                                                                            </p>
                                                                        </div>
                                                                    </FormItem>
                                                                </RadioGroup>
                                                            </FormControl>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>

                                            <Button type="submit" className="w-full h-16 text-lg font-bold shadow-medium mt-10" variant="hero" disabled={isSubmitting}>
                                                {isSubmitting ? (
                                                    <span className="flex items-center gap-2">
                                                        <Loader2 className="w-5 h-5 animate-spin" />
                                                        Traitement en cours...
                                                    </span>
                                                ) : (
                                                    `Confirmer et Acheter — ${totalPrice.toLocaleString()} TND`
                                                )}
                                            </Button>

                                            <div className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground pt-4">
                                                <ShieldCheck className="w-4 h-4 text-green-600" />
                                                Transaction Hautement Sécurisée
                                            </div>
                                        </form>
                                    </Form>
                                </motion.div>
                            </div>

                            {/* Right Side: Summary */}
                            <div className="lg:col-span-5">
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-border/50 shadow-elegant sticky top-32"
                                >
                                    <h2 className="font-serif text-2xl font-semibold mb-8">Résumé de Commande</h2>

                                    <div className="space-y-6 mb-10 max-h-[380px] overflow-y-auto pr-4 custom-scrollbar">
                                        {items.map((item, idx) => (
                                            <div key={`${item.id}-${item.size}`} className="flex gap-4 group">
                                                <div className="w-20 h-24 rounded-xl overflow-hidden bg-secondary/50 flex-shrink-0 relative shadow-soft">
                                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                </div>
                                                <div className="flex-1 flex flex-col justify-center">
                                                    <div className="flex justify-between items-start">
                                                        <h3 className="font-serif font-bold text-base leading-tight">{item.name}</h3>
                                                        <p className="font-bold text-sm whitespace-nowrap ml-4">{(item.price * item.quantity).toLocaleString()} TND</p>
                                                    </div>
                                                    <div className="flex items-center gap-3 mt-2">
                                                        <span className="text-[10px] font-bold uppercase bg-secondary px-2 py-0.5 rounded text-muted-foreground">Qté: {item.quantity}</span>
                                                        {item.size && <span className="text-[10px] font-bold uppercase bg-primary/5 px-2 py-0.5 rounded text-primary">Taille: {item.size}</span>}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="space-y-3 pt-6 border-t border-border/50">
                                        <div className="flex justify-between text-muted-foreground text-sm font-medium">
                                            <span>Sous-total</span>
                                            <span>{totalPrice.toLocaleString()} TND</span>
                                        </div>
                                        <div className="flex justify-between text-muted-foreground text-sm font-medium">
                                            <span>Livraison Boutique</span>
                                            <span className="text-green-600 font-bold uppercase text-[10px] tracking-widest flex items-center gap-2">
                                                Gratuite <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                                            </span>
                                        </div>

                                        <Separator className="my-4" />

                                        <div className="flex justify-between text-2xl">
                                            <span className="font-serif font-bold">Total à régler</span>
                                            <span className="font-serif font-bold text-primary">{totalPrice.toLocaleString()} <span className="text-xs">TND</span></span>
                                        </div>
                                    </div>

                                    <div className="mt-8 p-6 bg-secondary/20 rounded-2xl border border-secondary">
                                        <p className="text-xs text-muted-foreground leading-relaxed italic font-serif opacity-75">
                                            Nos livraisons sont effectuées sous 24h à 48h jours ouvrables. Vous recevrez une notification par SMS lors de l'expédition de votre commande.
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <AlertDialog open={!!orderSuccess} onOpenChange={() => orderSuccess && navigate("/")}>
                <AlertDialogContent className="max-w-[400px] rounded-[2rem] p-8 border-none shadow-hover">
                    <AlertDialogHeader className="flex flex-col items-center text-center space-y-4">
                        <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mb-2">
                            <CheckCircle2 className="w-10 h-10 text-green-500" />
                        </div>
                        <AlertDialogTitle className="font-serif text-3xl font-bold">Commande Confirmée !</AlertDialogTitle>
                        <AlertDialogDescription className="text-muted-foreground text-sm leading-relaxed px-4">
                            Merci pour votre confiance. Votre commande <span className="font-bold text-foreground">#{orderSuccess?.id}</span> a été enregistrée avec succès.
                            <br /><br />
                            Notre équipe vous contactera par téléphone pour confirmer les détails de la livraison.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter className="mt-6">
                        <AlertDialogAction
                            onClick={() => navigate("/")}
                            className={cn(buttonVariants({ variant: "hero" }), "w-full h-14 rounded-xl font-bold text-base shadow-soft hover:shadow-medium transition-all")}
                        >
                            Retour à l'accueil
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </MainLayout>
    );
};

export default Checkout;
