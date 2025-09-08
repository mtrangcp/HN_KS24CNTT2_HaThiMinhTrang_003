interface Product {
  id: number;
  name: string;
  price: number;
  isAvailable: boolean;
}

interface ItemProps {
  product: Product;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function ItemTodo({ product, onToggle, onDelete }: ItemProps) {
  const formatVND = (n: number) =>
    n.toLocaleString("vi-VN", { style: "currency", currency: "VND" });

  return (
    <tr>
      <td>{product.name}</td>
      <td className="td-price">{formatVND(product.price)}</td>
      <td>
        <span className={product.isAvailable ? "available" : "outOfStock"}>
          {product.isAvailable ? "Còn hàng" : "Hết hàng"}
        </span>
      </td>
      <td className="action">
        <button className="edit" onClick={() => onToggle(product.id)}>
          Đánh dấu
        </button>
        <button className="del" onClick={() => onDelete(product.id)}>
          Xóa
        </button>
      </td>
    </tr>
  );
}
