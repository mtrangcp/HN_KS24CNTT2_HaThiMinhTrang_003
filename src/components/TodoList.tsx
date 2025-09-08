import { useEffect, useMemo, useState } from "react";
import Header from "./Header";
import ItemTodo from "./ItemTodo";

interface Product {
  id: number;
  name: string;
  price: number;
  isAvailable: boolean;
}

const listDefault: Product[] = [
  { id: 1, name: "Laptop DELL", price: 29000000, isAvailable: true },
  { id: 2, name: "Laptop HP", price: 23000000, isAvailable: false },
  { id: 3, name: "Laptop Asus", price: 20000000, isAvailable: true },
  { id: 4, name: "Laptop Lenovo", price: 25000000, isAvailable: true },
  { id: 5, name: "Laptop Acer", price: 18000000, isAvailable: false },
  { id: 6, name: "Laptop MSI", price: 32000000, isAvailable: true },
];

const LS_KEY = "products";

export default function TodoList() {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(LS_KEY);
      return saved ? (JSON.parse(saved) as Product[]) : listDefault;
    } catch {
      return listDefault;
    }
  });

  const [newTitle, setNewTitle] = useState<string>("");
  const [newPrice, setNewPrice] = useState<number>(0);
  const [newAvailable, setNewAvailable] = useState<boolean>(true);

  const [page, setPage] = useState<number>(1);
  const pageSize = 3;
  const totalPages = Math.ceil(products.length / pageSize);

  const pageData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return products.slice(start, start + pageSize);
  }, [products, page]);

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(products));
  }, [products]);

  const getNextId = (arr: Product[]) =>
    (arr.length ? Math.max(...arr.map((p) => p.id)) : 0) + 1;

  const handleAdd = () => {
    if (!newTitle.trim()) {
      alert("Tên sản phẩm không được trống");
      return;
    }
    if (!Number.isFinite(newPrice) || newPrice <= 0) {
      alert("Giá phải là số dương");
      return;
    }

    const newProduct: Product = {
      id: getNextId(products),
      name: newTitle.trim(),
      price: Math.round(newPrice),
      isAvailable: newAvailable,
    };

    setProducts((prev) => [...prev, newProduct]);
    setNewTitle("");
    setNewPrice(0);
    setNewAvailable(true);

    const after = products.length + 1;
    const newTotalPages = Math.ceil(after / pageSize);
    setPage(newTotalPages);
  };

  const handleToggle = (id: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isAvailable: !p.isAvailable } : p))
    );
  };

  const handleDelete = (id: number) => {
    const ok = window.confirm("Bạn có chắc muốn xóa?");
    if (!ok) return;
    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== id);
      const newTotalPages = Math.max(1, Math.ceil(next.length / pageSize));
      if (page > newTotalPages) setPage(newTotalPages);
      return next;
    });
  };

  return (
    <div>
      <Header />

      <div className="main">
        <div className="line-1">
          <img
            src="https://png.pngtree.com/png-vector/20190507/ourmid/pngtree-vector-plus-icon-png-image_1025536.jpg"
            alt="img"
          />
          <span>Thêm sản phẩm mới</span>
        </div>

        <div className="line-2">
          <input
            type="text"
            placeholder="Tên sản phẩm"
            className="input-name"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />

          <input
            type="number"
            placeholder="Giá (đ)"
            className="input-price"
            value={Number.isNaN(newPrice) ? 0 : newPrice}
            onChange={(e) => setNewPrice(+e.target.value)}
          />

          <div className="checkbox">
            <input
              type="checkbox"
              id="chb"
              checked={newAvailable}
              onChange={(e) => setNewAvailable(e.target.checked)}
            />
            <label htmlFor="chb">Còn hàng</label>
          </div>

          <button onClick={handleAdd}>Thêm</button>
        </div>
      </div>

      <div className="table">
        <div className="title">
          <img
            src="https://static.vecteezy.com/system/resources/previews/004/899/584/non_2x/simple-design-checklist-icon-free-vector.jpg"
            alt=""
          />
          <h3>Danh sách sản phẩm</h3>
        </div>

        <table>
          <thead>
            <tr>
              <th>Tên sản phẩm</th>
              <th>Giá</th>
              <th>Trạng thái</th>
              <th>Hành động</th>
            </tr>
          </thead>

          <tbody>
            {pageData.map((pro) => (
              <ItemTodo
                key={pro.id}
                product={pro}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))}
          </tbody>
        </table>

        <p className="total">Tổng số sản phẩm: {products.length}</p>

        <div className="pagination">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={p === page ? "activeBtn" : ""}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
