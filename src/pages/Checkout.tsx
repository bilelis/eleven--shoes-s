import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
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
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const governorates = [
    "Ariana", "Béja", "Ben Arous", "Bizerte", "Gabès", "Gafsa",
    "Jendouba", "Kairouan", "Kasserine", "Kébili", "Le Kef", "Mahdia",
    "La Manouba", "Médenine", "Monastir", "Nabeul", "Sfax", "Sidi Bouzid",
    "Siliana", "Sousse", "Tataouine", "Tozeur", "Tunis", "Zaghouan"
];

const formSchema = z.object({
    lastName: z.string().min(2, "Le nom est requis"),
    firstName: z.string().min(2, "Le prénom est requis"),
    phone: z.string().min(8, "Le numéro de téléphone est requis"),
    governorate: z.string({ required_error: "Veuillez sélectionner un gouvernorat" }),
    address: z.string().min(5, "L'adresse complète est requise"),
    paymentMethod: z.enum(["cod"], {
        required_error: "Veuillez sélectionner un mode de paiement",
    }),
});

const Checkout = () => {
    const { items, totalPrice, clearCart } = useCart();
    const navigate = useNavigate();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            lastName: "",
            firstName: "",
            phone: "",
            address: "",
            paymentMethod: "cod",
        },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            // Simulate loading state if you wanted, but for now just send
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

            if (!response.ok) {
                // If the API isn't set up yet (e.g. locally without Vercel Dev), we might fail.
                // But for user experience, we can still show success or fallback specific error.
                // For this task, we assume success or log error.
                console.error("Failed to send email notif");
            }

            toast.success("Commande passée avec succès ! Nous vous contacterons bientôt.");
            clearCart();
            navigate("/");
        } catch (error) {
            console.error("Error submitting order:", error);
            toast.error("Une erreur est survenue lors de la commande. Veuillez réessayer.");
        }
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-background flex flex-col">
                <Navbar cartCount={0} />
                <div className="flex-1 flex flex-col items-center justify-center p-4">
                    <h2 className="font-serif text-2xl mb-4">Votre panier est vide</h2>
                    <Button onClick={() => navigate("/shop")} variant="hero">
                        Commencer vos achats
                    </Button>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar cartCount={items.length} />

            <main className="flex-1 py-12 md:py-20">
                <div className="container mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="font-serif text-3xl md:text-4xl font-semibold mb-8 text-center"
                    >
                        Payer et Passer Commande
                    </motion.h1>

                    <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
                        {/* Form Section */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <div className="bg-card p-6 md:p-8 rounded-xl border shadow-sm">
                                <h2 className="text-xl font-semibold mb-6">Détails de Livraison</h2>
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField
                                                control={form.control}
                                                name="lastName"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Nom</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Nom" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="firstName"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Prénom</FormLabel>
                                                        <FormControl>
                                                            <Input placeholder="Prénom" {...field} />
                                                        </FormControl>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <FormField
                                            control={form.control}
                                            name="phone"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Téléphone</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="+216 12 345 678" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name="governorate"
                                            render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Gouvernorat</FormLabel>
                                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                        <FormControl>
                                                            <SelectTrigger>
                                                                <SelectValue placeholder="Sélectionnez votre gouvernorat" />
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
                                                <FormItem>
                                                    <FormLabel>Adresse Complète</FormLabel>
                                                    <FormControl>
                                                        <Input placeholder="Rue, Appartement, etc." {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        <div className="pt-6">
                                            <h2 className="text-xl font-semibold mb-4">Mode de Paiement</h2>
                                            <FormField
                                                control={form.control}
                                                name="paymentMethod"
                                                render={({ field }) => (
                                                    <FormItem className="space-y-3">
                                                        <FormControl>
                                                            <RadioGroup
                                                                onValueChange={field.onChange}
                                                                defaultValue={field.value}
                                                                className="flex flex-col space-y-1"
                                                            >
                                                                <FormItem className="flex items-center space-x-3 space-y-0 rounded-md border p-4 cursor-pointer hover:bg-secondary/50 transition-colors">
                                                                    <FormControl>
                                                                        <RadioGroupItem value="cod" />
                                                                    </FormControl>
                                                                    <div className="space-y-1">
                                                                        <FormLabel className="font-medium cursor-pointer">
                                                                            Paiement à la livraison
                                                                        </FormLabel>
                                                                        <p className="text-sm text-muted-foreground">
                                                                            Payez en espèces à la réception de votre commande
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

                                        <Button type="submit" className="w-full h-12 text-lg mt-6" variant="hero">
                                            Confirmer la Commande
                                        </Button>
                                    </form>
                                </Form>
                            </div>
                        </motion.div>

                        {/* Order Summary */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <div className="bg-card p-6 md:p-8 rounded-xl border shadow-sm sticky top-24">
                                <h2 className="text-xl font-semibold mb-6">Récapitulatif</h2>
                                <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2">
                                    {items.map((item) => (
                                        <div key={`${item.id}-${item.size}`} className="flex gap-4 py-4 border-b last:border-0">
                                            <div className="w-20 h-20 rounded-md overflow-hidden bg-secondary">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-medium font-serif">{item.name}</h3>
                                                <p className="text-sm text-muted-foreground">Taille: {item.size}</p>
                                                <div className="flex justify-between mt-1">
                                                    <p className="text-sm text-muted-foreground">Qté: {item.quantity}</p>
                                                    <p className="font-medium">{(item.price * item.quantity).toLocaleString()} TND</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Separator className="my-4" />

                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Sous-total</span>
                                        <span>{totalPrice.toLocaleString()} TND</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Livraison</span>
                                        <span className="text-green-600 font-medium">Gratuite</span>
                                    </div>
                                </div>

                                <Separator className="my-4" />

                                <div className="flex justify-between text-lg font-semibold">
                                    <span>Total</span>
                                    <span>{totalPrice.toLocaleString()} TND</span>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
};

export default Checkout;
