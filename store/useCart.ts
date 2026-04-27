import { create } from "zustand";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";

type CartItem = {
  id: number;
  qty: number;
};

type CartState = {
  items: CartItem[];
  loading: number[];

  add: (productId: number) => Promise<void>;
  inc: (productId: number) => Promise<void>;
  dec: (productId: number) => Promise<void>;

  getQty: (productId: number) => number;
  isLoading: (productId: number) => boolean;
};

export const useCart = create<CartState>((set, get) => ({
  items: [],
  loading: [],

  setLoading: (id: number, value: boolean) =>
    set((state) => ({
      loading: value
        ? [...state.loading, id]
        : state.loading.filter((i) => i !== id),
    })),

  getQty: (id) => get().items.find((i) => i.id === id)?.qty || 0,
  isLoading: (id) => get().loading.includes(id),

  add: async (productId: number) => {
    const { setLoading, items, inc } = get();
    setLoading(productId, true);

    const token = Cookies.get("wpDigitsToken");
    if (!token) {
      toast.error("لطفا ابتدا وارد شوید");
      setLoading(productId, false);
      return;
    }

    const exists = items.find((i) => i.id === productId);
    if (exists) {
      await inc(productId);
      setLoading(productId, false);
      return;
    }

    // ✅ درست: set باید Partial<CartState> برگردونه
    set((state) => ({
      items: [...state.items, { id: productId, qty: 1 }],
    }));

    try {
      const res = await fetch(
        `https://shop.pedarpesar.com/wp-json/pedarpesar/v1/cart/add`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ product_id: productId, quantity: 1 }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || data.message || "خطا در افزودن محصول");
        // rollback
        set((state) => ({
          items: state.items.filter((i) => i.id !== productId),
        }));
      } else {
        toast.success("✅ محصول به سبد خرید اضافه شد");
      }
    } catch (err: any) {
      console.error(err);
      toast.error("❌ خطا در ارتباط با سرور");
      set((state) => ({
        items: state.items.filter((i) => i.id !== productId),
      }));
    } finally {
      setLoading(productId, false);
    }
  },

  inc: async (productId: number) => {
    const { setLoading, getQty } = get();
    setLoading(productId, true);

    const token = Cookies.get("wpDigitsToken");
    if (!token) {
      toast.error("لطفا ابتدا وارد شوید");
      setLoading(productId, false);
      return;
    }

    const currentQty = getQty(productId);

    set((state) => ({
      items: state.items.map((i) =>
        i.id === productId ? { ...i, qty: i.qty + 1 } : i
      ),
    }));

    try {
      const res = await fetch(
        `https://shop.pedarpesar.com/wp-json/pedarpesar/v1/cart/update-item`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            product_id: String(productId),
            action: "increment",
            amount: "1",
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || data.message || "خطا در بروزرسانی تعداد");
        // rollback
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId ? { ...i, qty: currentQty } : i
          ),
        }));
      }
    } catch (err: any) {
      console.error(err);
      toast.error("❌ خطا در ارتباط با سرور");
      set((state) => ({
        items: state.items.map((i) =>
          i.id === productId ? { ...i, qty: currentQty } : i
        ),
      }));
    } finally {
      setLoading(productId, false);
    }
  },

  dec: async (productId: number) => {
    const { setLoading, getQty } = get();
    setLoading(productId, true);

    const token = Cookies.get("wpDigitsToken");
    if (!token) {
      toast.error("لطفا ابتدا وارد شوید");
      setLoading(productId, false);
      return;
    }

    const currentQty = getQty(productId);

    if (currentQty === 1) {
      set((state) => ({
        items: state.items.filter((i) => i.id !== productId),
      }));

      try {
        const res = await fetch(
          `https://shop.pedarpesar.com/wp-json/pedarpesar/v1/cart/remove`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ product_id: String(productId) }),
          }
        );

        const data = await res.json();
        if (!res.ok) toast.error(data.error || "خطا در حذف محصول");
        else toast.success("🗑️ محصول حذف شد");
      } catch (err: any) {
        console.error(err);
        toast.error("❌ خطا در ارتباط با سرور");
        // rollback
        set((state) => ({
          items: [...state.items, { id: productId, qty: 1 }],
        }));
      } finally {
        setLoading(productId, false);
      }
    } else {
      set((state) => ({
        items: state.items.map((i) =>
          i.id === productId ? { ...i, qty: i.qty - 1 } : i
        ),
      }));

      try {
        const res = await fetch(
          `https://shop.pedarpesar.com/wp-json/pedarpesar/v1/cart/update-item`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              product_id: String(productId),
              action: "decrement",
              amount: "1",
            }),
          }
        );

        const data = await res.json();
        if (!res.ok) {
          toast.error(data.error || data.message || "خطا در کاهش تعداد");
          set((state) => ({
            items: state.items.map((i) =>
              i.id === productId ? { ...i, qty: currentQty } : i
            ),
          }));
        }
      } catch (err: any) {
        console.error(err);
        toast.error("❌ خطا در ارتباط با سرور");
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId ? { ...i, qty: currentQty } : i
          ),
        }));
      } finally {
        setLoading(productId, false);
      }
    }
  },
}));
