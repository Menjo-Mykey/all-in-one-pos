import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useBusinessContext } from '@/contexts/BusinessContext';
import { useToast } from '@/hooks/use-toast';
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  CreditCard,
  Banknote,
  Smartphone,
  User,
  Search,
} from 'lucide-react';

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  type: 'service' | 'product';
}

export const POS: React.FC = () => {
  const { selectedBusiness } = useBusinessContext();
  const { toast } = useToast();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerContact, setCustomerContact] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'mpesa' | 'card'>('cash');
  const [selectedBarber, setSelectedBarber] = useState('');

  // Mock data - in real app, this would come from Supabase
  const services = [
    { id: '1', name: 'Haircut', price: 500, duration: 30 },
    { id: '2', name: 'Beard Trim', price: 300, duration: 15 },
    { id: '3', name: 'Hair Wash', price: 200, duration: 10 },
    { id: '4', name: 'Full Service', price: 800, duration: 60 },
  ];

  const products = [
    { id: '1', name: '20L Water Bottle', price: 180, stock: 45 },
    { id: '2', name: '5L Water Bottle', price: 80, stock: 120 },
    { id: '3', name: '1L Water Bottle', price: 25, stock: 200 },
    { id: '4', name: 'Hair Gel', price: 150, stock: 15 },
  ];

  const barbers = [
    { id: '1', name: 'Mike Johnson', commission: 40 },
    { id: '2', name: 'David Brown', commission: 35 },
    { id: '3', name: 'Alex Wilson', commission: 45 },
  ];

  const addToCart = (item: any, type: 'service' | 'product') => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id && cartItem.type === type);
    
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id && cartItem.type === type
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, {
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: 1,
        type
      }]);
    }
  };

  const updateQuantity = (id: string, type: 'service' | 'product', quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id, type);
      return;
    }
    
    setCart(cart.map(item =>
      item.id === id && item.type === type
        ? { ...item, quantity }
        : item
    ));
  };

  const removeFromCart = (id: string, type: 'service' | 'product') => {
    setCart(cart.filter(item => !(item.id === id && item.type === type)));
  };

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const completeSale = () => {
    if (cart.length === 0) {
      toast({
        title: "Error",
        description: "Cart is empty",
        variant: "destructive",
      });
      return;
    }

    if (selectedBusiness?.type === 'triplek' && !selectedBarber) {
      toast({
        title: "Error",
        description: "Please select a barber for barbershop services",
        variant: "destructive",
      });
      return;
    }

    // In real app, this would save to Supabase
    toast({
      title: "Sale Completed",
      description: `Sale of KSh ${total.toLocaleString()} completed successfully`,
    });

    // Reset form
    setCart([]);
    setCustomerName('');
    setCustomerContact('');
    setSelectedBarber('');
  };

  if (!selectedBusiness) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Please select a business to access POS</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Products/Services */}
      <div className="lg:col-span-2 space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-2">Point of Sale</h1>
          <p className="text-muted-foreground">
            {selectedBusiness.name} - {selectedBusiness.type === 'triplek' ? 'Services' : 'Products'}
          </p>
        </div>

        {selectedBusiness.type === 'triplek' && (
          <Card>
            <CardHeader>
              <CardTitle>Services</CardTitle>
              <CardDescription>Available barbershop services</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <div key={service.id} className="border rounded-lg p-4 hover:bg-accent cursor-pointer"
                       onClick={() => addToCart(service, 'service')}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{service.name}</h3>
                        <p className="text-sm text-muted-foreground">{service.duration} mins</p>
                      </div>
                      <Badge>KSh {service.price}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {selectedBusiness.type === 'swan' && (
          <Card>
            <CardHeader>
              <CardTitle>Products</CardTitle>
              <CardDescription>Available water products</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {products.map((product) => (
                  <div key={product.id} className="border rounded-lg p-4 hover:bg-accent cursor-pointer"
                       onClick={() => addToCart(product, 'product')}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">Stock: {product.stock}</p>
                      </div>
                      <Badge>KSh {product.price}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Cart & Checkout */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Cart
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {cart.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">Cart is empty</p>
            ) : (
              <>
                {cart.map((item) => (
                  <div key={`${item.id}-${item.type}`} className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-muted-foreground">
                        KSh {item.price} × {item.quantity}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, item.type, item.quantity - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center">{item.quantity}</span>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => updateQuantity(item.id, item.type, item.quantity + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => removeFromCart(item.id, item.type)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total:</span>
                  <span>KSh {total.toLocaleString()}</span>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Customer Name</label>
              <Input
                placeholder="Enter customer name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Contact</label>
              <Input
                placeholder="Phone or email"
                value={customerContact}
                onChange={(e) => setCustomerContact(e.target.value)}
              />
            </div>
            {selectedBusiness.type === 'triplek' && (
              <div>
                <label className="text-sm font-medium">
                  Barber <span className="text-destructive">*</span>
                </label>
                <Select value={selectedBarber} onValueChange={setSelectedBarber}>
                  <SelectTrigger className={!selectedBarber && cart.length > 0 ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select barber" />
                  </SelectTrigger>
                  <SelectContent>
                    {barbers.map((barber) => (
                      <SelectItem key={barber.id} value={barber.id}>
                        {barber.name} ({barber.commission}% commission)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {!selectedBarber && cart.length > 0 && (
                  <p className="text-xs text-destructive mt-1">Barber selection is required</p>
                )}
              </div>
            )}
            <div>
              <label className="text-sm font-medium">Payment Method</label>
              <Select value={paymentMethod} onValueChange={(value: any) => setPaymentMethod(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">
                    <div className="flex items-center gap-2">
                      <Banknote className="h-4 w-4" />
                      Cash
                    </div>
                  </SelectItem>
                  <SelectItem value="mpesa">
                    <div className="flex items-center gap-2">
                      <Smartphone className="h-4 w-4" />
                      M-Pesa
                    </div>
                  </SelectItem>
                  <SelectItem value="card">
                    <div className="flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      Card
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button 
              onClick={completeSale} 
              disabled={cart.length === 0 || (selectedBusiness.type === 'triplek' && !selectedBarber)} 
              className="w-full"
            >
              Complete Sale - KSh {total.toLocaleString()}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};