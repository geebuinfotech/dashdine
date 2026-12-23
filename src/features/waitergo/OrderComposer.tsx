import { useState } from "react";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import {
  ArrowLeft,
  Search,
  Mic,
  Plus,
  Minus,
  Send,
  Pause,
  Percent,
  Trash2,
  FileText,
  Printer,
  Flame,
  Star,
  Edit2,
  ChefHat,
  Clock,
  CheckCircle2,
  Utensils,
  Receipt,
  CreditCard,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { SendToKitchenModal } from "./SendToKitchenModal";
import { GuestCheckPrint } from "./GuestCheckPrint";
import { PaymentScreen } from "./PaymentScreen";

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  tags?: string[];
  available: boolean;
  favorite?: boolean;
}

interface OrderLine {
  id: string;
  menuItem: MenuItem;
  quantity: number;
  modifiers: string[];
  course: "starter" | "main" | "dessert";
  status: "new" | "sent" | "fired";
  notes?: string;
  kitchenStatus?: "cooking" | "processed" | "ready" | "served";
}

interface KOTRound {
  id: string;
  roundNumber: number;
  timestamp: string;
  items: OrderLine[];
  status: "cooking" | "processed" | "ready" | "served";
}

const mockMenuItems: MenuItem[] = [
  {
    id: "1",
    name: "Caesar Salad",
    price: 12.5,
    category: "Starters",
    tags: ["veg"],
    available: true,
    favorite: true,
  },
  {
    id: "2",
    name: "Chicken Wings",
    price: 15.0,
    category: "Starters",
    tags: ["spicy"],
    available: true,
  },
  {
    id: "3",
    name: "Grilled Salmon",
    price: 28.5,
    category: "Mains",
    available: true,
  },
  {
    id: "4",
    name: "Beef Burger",
    price: 18.0,
    category: "Mains",
    available: false,
  },
  {
    id: "5",
    name: "Margherita Pizza",
    price: 16.5,
    category: "Mains",
    tags: ["veg"],
    available: true,
  },
  {
    id: "6",
    name: "Coca Cola",
    price: 3.5,
    category: "Beverages",
    available: true,
  },
  {
    id: "7",
    name: "Tiramisu",
    price: 8.5,
    category: "Desserts",
    available: true,
  },
];

export function OrderComposer({ table, onClose }: { table: any; onClose: () => void }) {
  const [selectedCategory, setSelectedCategory] = useState("Starters");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [orderLines, setOrderLines] = useState<OrderLine[]>([]);
  const [speedMode, setSpeedMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSendModal, setShowSendModal] = useState(false);
  
  // KOT Rounds state
  const [kotRounds, setKotRounds] = useState<KOTRound[]>([
    // Mock existing KOT rounds for demo (simulating reopened order)
    {
      id: "kot-1",
      roundNumber: 1,
      timestamp: "2025-02-01 12:15 PM",
      items: [
        {
          id: "item-1",
          menuItem: mockMenuItems[0], // Caesar Salad
          quantity: 2,
          modifiers: ["No Onions"],
          course: "starter",
          status: "sent",
          kitchenStatus: "ready",
        },
        {
          id: "item-2",
          menuItem: mockMenuItems[2], // Grilled Salmon
          quantity: 1,
          modifiers: ["Well Done"],
          course: "main",
          status: "sent",
          kitchenStatus: "cooking",
          notes: "No pepper please"
        }
      ],
      status: "cooking"
    },
    {
      id: "kot-2",
      roundNumber: 2,
      timestamp: "2025-02-01 12:28 PM",
      items: [
        {
          id: "item-3",
          menuItem: mockMenuItems[5], // Coca Cola
          quantity: 2,
          modifiers: [],
          course: "main",
          status: "sent",
          kitchenStatus: "served",
        }
      ],
      status: "served"
    }
  ]);
  const [kotCounter, setKotCounter] = useState(3); // Next KOT number
  
  // Edit order line state
  const [editingLine, setEditingLine] = useState<OrderLine | null>(null);
  const [editModifiers, setEditModifiers] = useState<string[]>([]);
  const [editNotes, setEditNotes] = useState("");

  // Guest check state
  const [guestCheckPrinted, setGuestCheckPrinted] = useState(
    table.status === "guest-check-printed"
  );
  const [showPaymentScreen, setShowPaymentScreen] = useState(false);

  // Item detail panel state
  const [quantity, setQuantity] = useState(1);
  const [selectedModifiers, setSelectedModifiers] = useState<string[]>([]);
  const [cookingNotes, setCookingNotes] = useState("");

  const categories = ["Starters", "Mains", "Beverages", "Desserts"];

  const filteredItems = mockMenuItems.filter(
    (item) =>
      item.category === selectedCategory &&
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleItemClick = (item: MenuItem) => {
    if (speedMode) {
      // Speed mode: add directly
      addToOrder(item, 1, [], "main");
    } else {
      // Normal mode: open details panel
      setSelectedItem(item);
      setQuantity(1);
      setSelectedModifiers([]);
      setCookingNotes("");
    }
  };

  const addToOrder = (
    item: MenuItem,
    qty: number,
    mods: string[],
    course: "starter" | "main" | "dessert"
  ) => {
    const newLine: OrderLine = {
      id: Date.now().toString(),
      menuItem: item,
      quantity: qty,
      modifiers: mods,
      course,
      status: "new",
      notes: cookingNotes,
    };
    setOrderLines([...orderLines, newLine]);
    setSelectedItem(null);
    setCookingNotes("");
  };

  const removeLine = (id: string) => {
    setOrderLines(orderLines.filter((line) => line.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setOrderLines(
      orderLines.map((line) => {
        if (line.id === id) {
          const newQty = Math.max(1, line.quantity + delta);
          return { ...line, quantity: newQty };
        }
        return line;
      })
    );
  };

  // Edit order line functions
  const handleEditLine = (line: OrderLine) => {
    setEditingLine(line);
    setEditModifiers(line.modifiers);
    setEditNotes(line.notes || "");
  };

  const saveEditedLine = () => {
    if (editingLine) {
      setOrderLines(
        orderLines.map((line) =>
          line.id === editingLine.id
            ? { ...line, modifiers: editModifiers, notes: editNotes }
            : line
        )
      );
      setEditingLine(null);
      setEditModifiers([]);
      setEditNotes("");
    }
  };

  const cancelEdit = () => {
    setEditingLine(null);
    setEditModifiers([]);
    setEditNotes("");
  };

  const subtotal = orderLines.reduce(
    (sum, line) => sum + line.menuItem.price * line.quantity,
    0
  );

  const newItemsCount = orderLines.filter((line) => line.status === "new").length;

  // Guest Check Print Ref
  const guestCheckRef = useRef<HTMLDivElement>(null);

  // React to Print function
  const handlePrintGuestCheck = useReactToPrint({
    contentRef: guestCheckRef,
  });

  return (
    <div className="h-dvh flex flex-col bg-white">
      {/* Header */}
      <div className="border-b px-4 py-3 flex items-center justify-between bg-white max-2xl:flex-wrap gap-y-2">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div>
            <div className="font-semibold text-lg flex items-center gap-2">
              {table.name}
              {table.orderType && (
                <Badge
                  variant="outline"
                  className={`text-xs ${
                    table.orderType === "take-away"
                      ? "border-blue-400 text-blue-700 bg-blue-50"
                      : table.orderType === "delivery"
                      ? "border-orange-400 text-orange-700 bg-orange-50"
                      : table.orderType === "online"
                      ? "border-purple-400 text-purple-700 bg-purple-50"
                      : "border-emerald-400 text-emerald-700 bg-emerald-50"
                  }`}
                >
                  {table.orderType === "take-away"
                    ? "Take Away"
                    : table.orderType === "delivery"
                    ? "Delivery"
                    : table.orderType === "online"
                    ? "Online"
                    : "Dine In"}
                </Badge>
              )}
            </div>
            <div className="text-xs text-gray-500">
              {table.floor} • {table.covers ? `${table.covers} Covers` : "New Order"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 max-2xl:flex-wrap">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Mic className="size-5 text-gray-600" />
          </button>
          <button
            onClick={() => setSpeedMode(!speedMode)}
            className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              speedMode
                ? "bg-[#F59E0B] text-dd-navy"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Speed Mode
          </button>
        </div>
      </div>

      {/* 3-Panel Layout */}
      <div className="flex-1 flex flex-col xl:flex-row overflow-y-auto xl:overflow-hidden">
        {/* Panel 1: Menu (Left 35%) */}
        <div className="w-full xl:w-[35%] border-b xl:border-b-0 xl:border-r flex flex-col bg-gray-50 max-h-[50vh] xl:max-h-none flex-shrink-0">
          {/* Search */}
          <div className="p-3 border-b bg-white">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Search menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-10"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded hover:bg-gray-100">
                <Mic className="size-4 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Categories */}
          <div className="p-3 border-b bg-white">
            <div className="flex gap-2 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === cat
                      ? "bg-[#F59E0B] text-dd-navy"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Menu Items List */}
          <div className="flex-1 overflow-auto p-3 space-y-2">
            {filteredItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item)}
                disabled={!item.available}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  selectedItem?.id === item.id
                    ? "bg-emerald-50 border-emerald-500"
                    : item.available
                    ? "bg-white border-gray-200 hover:border-emerald-300 hover:bg-emerald-50"
                    : "bg-gray-100 border-gray-200 opacity-50"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      {item.favorite && (
                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                      )}
                      <span className="font-medium text-sm">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-semibold text-emerald-600">
                        ${item.price.toFixed(2)}
                      </span>
                      {item.tags?.map((tag) => (
                        <Badge
                          key={tag}
                          variant="outline"
                          className="text-[10px] h-4 px-1"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {!item.available && (
                    <Badge variant="destructive" className="text-[10px] h-5">
                      86
                    </Badge>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Panel 2: Item Details / Modifiers (Middle 30%) */}
        <div className="w-full xl:w-[30%] border-b xl:border-b-0 xl:border-r flex flex-col bg-white max-h-[50vh] xl:max-h-none flex-shrink-0">
          {selectedItem ? (
            <>
              <div className="p-4 border-b">
                <div className="font-semibold text-lg">{selectedItem.name}</div>
                <div className="text-emerald-600 font-semibold text-xl mt-1">
                  ${selectedItem.price.toFixed(2)}
                </div>
              </div>

              <div className="flex-1 overflow-auto p-4 space-y-4">
                {/* Size/Variant */}
                <div>
                  <Label className="text-sm font-semibold mb-2 block">Size</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Small", "Medium", "Large"].map((size) => (
                      <button
                        key={size}
                        className="px-3 py-2 rounded-lg border text-sm font-medium hover:border-emerald-500 hover:bg-emerald-50 transition-colors whitespace-nowrap"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Modifiers */}
                <div>
                  <Label className="text-sm font-semibold mb-2 block">
                    Modifiers
                  </Label>
                  <div className="space-y-2">
                    {["Add Cheese (+$2)", "Less Spice", "No Onions"].map(
                      (mod) => (
                        <label
                          key={mod}
                          className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                            checked={selectedModifiers.includes(mod)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedModifiers([...selectedModifiers, mod]);
                              } else {
                                setSelectedModifiers(
                                  selectedModifiers.filter((m) => m !== mod)
                                );
                              }
                            }}
                          />
                          <span className="text-sm">{mod}</span>
                        </label>
                      )
                    )}
                  </div>
                </div>

                {/* Cooking Notes */}
                <div>
                  <Label className="text-sm font-semibold mb-2 block">
                    Cooking Notes
                  </Label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {["Well Done", "Medium Rare", "Extra Sauce"].map((note) => (
                      <button
                        key={note}
                        onClick={() => setCookingNotes(note)}
                        className="px-3 py-1.5 text-xs rounded-full bg-gray-100 hover:bg-emerald-100 hover:text-emerald-700 transition-colors whitespace-nowrap"
                      >
                        {note}
                      </button>
                    ))}
                  </div>
                  <Textarea
                    placeholder="Add custom notes..."
                    value={cookingNotes}
                    onChange={(e) => setCookingNotes(e.target.value)}
                    className="h-20 text-sm"
                  />
                </div>

                {/* Quantity */}
                <div>
                  <Label className="text-sm font-semibold mb-2 block">
                    Quantity
                  </Label>
                  <div className="flex items-center gap-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="h-12 w-12"
                    >
                      <Minus className="size-4" />
                    </Button>
                    <div className="flex-1 text-center text-xl sm:text-2xl font-semibold min-w-0">
                      {quantity}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setQuantity(quantity + 1)}
                      className="h-12 w-12"
                    >
                      <Plus className="size-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Add to Order Button */}
              <div className="p-4 border-t">
                <Button
                  className="w-full h-12 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
                  onClick={() =>
                    addToOrder(selectedItem, quantity, selectedModifiers, "main")
                  }
                >
                  <Plus className="size-4 mr-2" />
                  Add to Order
                </Button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
              Select an item to see details
            </div>
          )}
        </div>

        {/* Panel 3: Ticket Cart (Right 35%) */}
        <div className="w-full xl:w-[35%] flex flex-col bg-gray-50 flex-shrink-0">
          {/* Ticket Header */}
          <div className="p-4 bg-white border-b">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-base">{table.name}</div>
                <div className="text-xs text-gray-500">
                  {table.covers} Guests • Server: John
                </div>
              </div>
            </div>
          </div>

          {/* Order Lines */}
          <div className="flex-1 overflow-auto p-4 space-y-3">
            {kotRounds.length === 0 && orderLines.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-400">
                <FileText className="size-12 mb-3" />
                <div className="text-sm">No items added yet</div>
              </div>
            ) : (
              <>
                {/* Previous KOT Rounds */}
                {kotRounds.map((kot) => (
                  <div key={kot.id} className="space-y-2">
                    {/* KOT Header */}
                    <div className="flex items-center justify-between px-3 py-2 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-lg max-sm:flex-wrap gap-y-2">
                      <div className="flex items-center gap-2 max-sm:flex-wrap">
                        <Printer className="size-4 text-purple-600" />
                        <span className="text-sm font-semibold text-purple-900">
                          KOT #{kot.roundNumber}
                        </span>
                        <span className="text-xs text-purple-600">{kot.timestamp}</span>
                      </div>
                      <Badge
                        className={`text-[10px] h-5 ${
                          kot.status === "cooking"
                            ? "bg-orange-100 text-orange-700 border-orange-300"
                            : kot.status === "processed"
                            ? "bg-blue-100 text-blue-700 border-blue-300"
                            : kot.status === "ready"
                            ? "bg-emerald-100 text-emerald-700 border-emerald-300"
                            : "bg-gray-100 text-gray-700 border-gray-300"
                        }`}
                      >
                        {kot.status === "cooking" && <><ChefHat className="size-3 inline mr-1" />Cooking</>}
                        {kot.status === "processed" && <><Clock className="size-3 inline mr-1" />Processed</>}
                        {kot.status === "ready" && <><CheckCircle2 className="size-3 inline mr-1" />Ready</>}
                        {kot.status === "served" && <><Utensils className="size-3 inline mr-1" />Served</>}
                      </Badge>
                    </div>

                    {/* KOT Items */}
                    {kot.items.map((item) => (
                      <div
                        key={item.id}
                        className="bg-white rounded-lg p-3 border border-purple-100 ml-2"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <div className="font-medium text-sm">
                                {item.menuItem.name}
                              </div>
                              {item.kitchenStatus && (
                                <Badge
                                  variant="outline"
                                  className={`text-[9px] h-4 px-1.5 ${
                                    item.kitchenStatus === "cooking"
                                      ? "border-orange-300 text-orange-700 bg-orange-50"
                                      : item.kitchenStatus === "processed"
                                      ? "border-blue-300 text-blue-700 bg-blue-50"
                                      : item.kitchenStatus === "ready"
                                      ? "border-emerald-300 text-emerald-700 bg-emerald-50"
                                      : "border-gray-300 text-gray-700 bg-gray-50"
                                  }`}
                                >
                                  {item.kitchenStatus === "cooking" && "Cooking"}
                                  {item.kitchenStatus === "processed" && "Processed"}
                                  {item.kitchenStatus === "ready" && "Ready"}
                                  {item.kitchenStatus === "served" && "Served"}
                                </Badge>
                              )}
                            </div>
                            {item.modifiers.length > 0 && (
                              <div className="text-xs text-gray-500 mt-1">
                                {item.modifiers.join(", ")}
                              </div>
                            )}
                            {item.notes && (
                              <div className="text-xs text-amber-600 mt-1 bg-amber-50 px-2 py-1 rounded">
                                {item.notes}
                              </div>
                            )}
                          </div>
                          <div className="text-sm font-semibold text-right">
                            ${(item.menuItem.price * item.quantity).toFixed(2)}
                          </div>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">Qty:</span>
                            <span className="text-sm font-medium">{item.quantity}</span>
                          </div>
                          <div className="text-xs text-purple-600 font-medium">
                            Sent to Kitchen
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}

                {/* Divider between KOT rounds and new items */}
                {kotRounds.length > 0 && orderLines.length > 0 && (
                  <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-300 border-dashed"></div>
                    </div>
                    <div className="relative flex justify-center">
                      <span className="bg-gray-50 px-3 text-xs text-gray-500 font-medium">
                        New Items
                      </span>
                    </div>
                  </div>
                )}

                {/* New Order Lines (not yet sent) */}
                {orderLines.map((line) => (
                  <div
                    key={line.id}
                    className="bg-white rounded-lg p-3 border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm">
                          {line.menuItem.name}
                        </div>
                        {line.modifiers.length > 0 && (
                          <div className="text-xs text-gray-500 mt-1">
                            {line.modifiers.join(", ")}
                          </div>
                        )}
                        {line.notes && (
                          <div className="text-xs text-amber-600 mt-1 bg-amber-50 px-2 py-1 rounded">
                            {line.notes}
                          </div>
                        )}
                      </div>
                      <div className="text-sm font-semibold text-right">
                        ${(line.menuItem.price * line.quantity).toFixed(2)}
                      </div>
                    </div>

                    <div className="flex items-center justify-between max-2xl:flex-wrap gap-y-2">
                      <div className="flex items-center gap-2 max-2xl:flex-wrap">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(line.id, -1)}
                          className="h-8 w-8 p-0"
                        >
                          <Minus className="size-3" />
                        </Button>
                        <span className="text-sm font-medium w-6 text-center">
                          {line.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => updateQuantity(line.id, 1)}
                          className="h-8 w-8 p-0"
                        >
                          <Plus className="size-3" />
                        </Button>
                      </div>

                      <div className="flex items-center gap-2 max-2xl:flex-wrap">
                        {line.status === "new" && (
                          <button
                            onClick={() => handleEditLine(line)}
                            className="text-blue-500 hover:text-blue-700 p-1"
                            title="Edit item"
                          >
                            <Edit2 className="size-4" />
                          </button>
                        )}
                        <Badge
                          variant="outline"
                          className={`text-[10px] h-5 ${
                            line.status === "new"
                              ? "border-blue-300 text-blue-700 bg-blue-50"
                              : line.status === "sent"
                              ? "border-emerald-300 text-emerald-700 bg-emerald-50"
                              : "border-amber-300 text-amber-700 bg-amber-50"
                          }`}
                        >
                          {line.status === "new"
                            ? "New"
                            : line.status === "sent"
                            ? "Sent"
                            : "Fired"}
                        </Badge>
                        <button
                          onClick={() => removeLine(line.id)}
                          className="text-red-500 hover:text-red-700 p-1"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Actions Footer */}
          <div className="border-t bg-white p-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold text-lg">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <Separator />

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" className="h-10">
                <Pause className="size-4 mr-2" />
                Hold
              </Button>
              <Button variant="outline" size="sm" className="h-10">
                <Percent className="size-4 mr-2" />
                Discount
              </Button>
              <Button variant="outline" size="sm" className="h-10">
                <Trash2 className="size-4 mr-2" />
                Void
              </Button>
              <Button variant="outline" size="sm" className="h-10">
                <Printer className="size-4 mr-2" />
                KOT
              </Button>
            </div>

            {/* Guest Check / Settle Check Button */}
            {table.amount && table.amount > 0 && (
              <Button
                className={`w-full h-12 ${
                  guestCheckPrinted
                    ? "bg-purple-600 hover:bg-purple-700"
                    : "bg-blue-600 hover:bg-blue-700"
                } text-white`}
                onClick={() => {
                  if (guestCheckPrinted) {
                    // Navigate to settlement/payment screen
                    setShowPaymentScreen(true);
                  } else {
                    // Print guest check
                    handlePrintGuestCheck();
                    alert("Guest check printed! Table status changed.");
                    setGuestCheckPrinted(true);
                  }
                }}
              >
                {guestCheckPrinted ? (
                  <>
                    <CreditCard className="size-4 mr-2" />
                    Settle Check
                  </>
                ) : (
                  <>
                    <Receipt className="size-4 mr-2" />
                    Guest Check
                  </>
                )}
              </Button>
            )}

            <Button
              className="w-full h-12 bg-[#F59E0B] hover:bg-[#D97706] text-dd-navy"
              disabled={newItemsCount === 0}
              onClick={() => setShowSendModal(true)}
            >
              <Send className="size-4 mr-2" />
              Send to Kitchen ({newItemsCount})
            </Button>
          </div>
        </div>
      </div>

      {/* Send to Kitchen Modal */}
      {showSendModal && (
        <SendToKitchenModal
          items={orderLines.filter((line) => line.status === "new")}
          onClose={() => setShowSendModal(false)}
          onConfirm={() => {
            setOrderLines(
              orderLines.map((line) =>
                line.status === "new" ? { ...line, status: "sent" } : line
              )
            );
            setShowSendModal(false);
          }}
        />
      )}

      {/* Edit Item Modal */}
      {editingLine && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-2xl max-h-[calc(100dvh-2rem)] overflow-y-auto">
            {/* Header */}
            <div className="p-4 sm:p-6 border-b">
              <div className="flex items-center justify-between gap-x-4 gap-y-2">
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold text-gray-900">Edit Item</h2>
                  <p className="text-sm text-gray-600 mt-1">{editingLine.menuItem.name}</p>
                </div>
                <button
                  onClick={cancelEdit}
                  className="text-gray-400 hover:text-gray-600 p-2 flex-shrink-0"
                >
                  <ArrowLeft className="size-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-4 sm:p-6 space-y-5 max-h-[60vh] overflow-auto">
              {/* Item Info */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium text-gray-900">{editingLine.menuItem.name}</div>
                    <div className="text-sm text-gray-600 mt-1">Qty: {editingLine.quantity}</div>
                  </div>
                  <div className="text-lg font-semibold text-emerald-600">
                    ${editingLine.menuItem.price.toFixed(2)}
                  </div>
                </div>
              </div>

              {/* Modifiers */}
              <div>
                <Label className="text-sm font-semibold mb-3 block">Modifiers</Label>
                <div className="space-y-2">
                  {["Add Cheese (+$2)", "Less Spice", "No Onions", "Extra Sauce", "Well Done", "Medium Rare"].map(
                    (mod) => (
                      <label
                        key={mod}
                        className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 cursor-pointer border border-gray-200"
                      >
                        <input
                          type="checkbox"
                          className="rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                          checked={editModifiers.includes(mod)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setEditModifiers([...editModifiers, mod]);
                            } else {
                              setEditModifiers(
                                editModifiers.filter((m) => m !== mod)
                              );
                            }
                          }}
                        />
                        <span className="text-sm font-medium text-gray-700">{mod}</span>
                      </label>
                    )
                  )}
                </div>
              </div>

              {/* Cooking Notes */}
              <div>
                <Label className="text-sm font-semibold mb-3 block">
                  Cooking Notes / Special Instructions
                </Label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {["Allergy: Nuts", "Make it Spicy", "No Dairy", "Low Salt"].map((note) => (
                    <button
                      key={note}
                      onClick={() => setEditNotes(note)}
                      className="px-3 py-1.5 text-xs font-medium rounded-full bg-gray-100 hover:bg-emerald-100 hover:text-emerald-700 transition-colors border border-gray-200 whitespace-nowrap"
                    >
                      {note}
                    </button>
                  ))}
                </div>
                <Textarea
                  placeholder="Type custom instructions for kitchen staff..."
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="h-24 text-sm resize-none"
                />
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 sm:p-6 border-t bg-gray-50 flex gap-3 max-sm:flex-wrap">
              <Button
                variant="outline"
                onClick={cancelEdit}
                className="flex-1 h-12 whitespace-nowrap"
              >
                Cancel
              </Button>
              <Button
                onClick={saveEditedLine}
                className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-700 text-white whitespace-nowrap"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Guest Check Print */}
      <div className="hidden">
        <GuestCheckPrint
          ref={guestCheckRef}
          table={table}
          orderLines={orderLines}
          subtotal={subtotal}
        />
      </div>

      {/* Payment Screen */}
      {showPaymentScreen && (
        <PaymentScreen
          table={table}
          orderLines={orderLines}
          subtotal={subtotal}
          onClose={() => setShowPaymentScreen(false)}
          onPaymentComplete={() => {
            alert("Payment completed successfully! Table is now closed.");
            setShowPaymentScreen(false);
            onClose();
          }}
        />
      )}
    </div>
  );
}