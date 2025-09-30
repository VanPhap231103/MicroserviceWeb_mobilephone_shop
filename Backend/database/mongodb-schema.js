// MongoDB Schema cho hệ thống kinh doanh điện thoại
// Sử dụng Mongoose để định nghĩa schema

const mongoose = require('mongoose');

// Schema cho Roles (vai trò người dùng)
const roleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Schema cho Provinces (tỉnh/thành phố)
const provinceSchema = new mongoose.Schema({
  code_name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  division_type: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Schema cho Districts (quận/huyện)
const districtSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  division_type: {
    type: String,
    trim: true
  },
  code_name: {
    type: String,
    required: true,
    trim: true
  },
  province_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Province',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Wards (phường/xã)
const wardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  division_type: {
    type: String,
    trim: true
  },
  code_name: {
    type: String,
    required: true,
    trim: true
  },
  district_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'District',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Addresses (địa chỉ)
const addressSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  house_number_and_street: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  is_active: {
    type: Boolean,
    default: true
  },
  province_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Province',
    required: true
  },
  district_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'District',
    required: true
  },
  ward_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Ward',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Users (người dùng)
const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 50
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  first_name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  last_name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 50
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    trim: true,
    match: [/^[0-9]{10,11}$/, 'Please enter a valid phone number']
  },
  avatar: {
    type: String,
    trim: true
  },
  active: {
    type: Boolean,
    default: true
  },
  role_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Role',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho User Addresses (địa chỉ người dùng)
const userAddressSchema = new mongoose.Schema({
  address_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Address',
    required: true
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  is_default: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Schema cho Categories (danh mục điện thoại)
const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  code_name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  images: [{
    type: String,
    trim: true
  }],
  is_active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Schema cho Colors (màu sắc điện thoại)
const colorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  code_name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  color_code: {
    type: String,
    required: true,
    match: [/^#[0-9A-F]{6}$/i, 'Please enter a valid hex color code']
  },
  description: {
    type: String,
    trim: true
  },
  is_active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Schema cho Storage Capacities (dung lượng lưu trữ)
const storageCapacitySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  code_name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  capacity_gb: {
    type: Number,
    required: true,
    min: 1
  },
  is_active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Schema cho Products (sản phẩm điện thoại)
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  images: [{
    type: String,
    trim: true
  }],
  brand: {
    type: String,
    required: true,
    trim: true
  },
  model: {
    type: String,
    required: true,
    trim: true
  },
  screen_size: {
    type: Number,
    min: 0
  },
  operating_system: {
    type: String,
    trim: true
  },
  processor: {
    type: String,
    trim: true
  },
  ram_gb: {
    type: Number,
    min: 0
  },
  battery_capacity: {
    type: Number,
    min: 0
  },
  camera_main: {
    type: String,
    trim: true
  },
  camera_front: {
    type: String,
    trim: true
  },
  is_active: {
    type: Boolean,
    default: true
  },
  category_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Product Colors (sản phẩm với màu sắc)
const productColorSchema = new mongoose.Schema({
  price: {
    type: Number,
    required: true,
    min: 0
  },
  is_active: {
    type: Boolean,
    default: true
  },
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  color_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Color',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Product Variants (biến thể sản phẩm)
const productVariantSchema = new mongoose.Schema({
  stock: {
    type: Number,
    default: 0,
    min: 0
  },
  sold: {
    type: Number,
    default: 0,
    min: 0
  },
  is_active: {
    type: Boolean,
    default: true
  },
  product_color_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProductColor',
    required: true
  },
  storage_capacity_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StorageCapacity',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Promotions (khuyến mãi)
const promotionSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  code_name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  discount_percentage: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  start_date: {
    type: Date,
    required: true
  },
  end_date: {
    type: Date,
    required: true
  },
  is_active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Schema cho Product Color Promotions
const productColorPromotionSchema = new mongoose.Schema({
  promotion_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Promotion',
    required: true
  },
  product_color_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ProductColor',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Payments (thanh toán)
const paymentSchema = new mongoose.Schema({
  transaction_id: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  total_amount: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'failed', 'cancelled'],
    default: 'pending'
  },
  payment_method: {
    type: String,
    enum: ['cash', 'bank_transfer', 'credit_card', 'momo', 'zalopay'],
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Order Status
const orderStatusSchema = new mongoose.Schema({
  code_name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Schema cho Deliveries (giao hàng)
const deliverySchema = new mongoose.Schema({
  recipient_name: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
    trim: true
  },
  province: {
    type: String,
    required: true,
    trim: true
  },
  district: {
    type: String,
    required: true,
    trim: true
  },
  ward: {
    type: String,
    required: true,
    trim: true
  },
  street: {
    type: String,
    trim: true
  },
  start_date: {
    type: Date
  },
  end_date: {
    type: Date
  }
}, {
  timestamps: true
});

// Schema cho Orders (đơn hàng)
const orderSchema = new mongoose.Schema({
  total_price: {
    type: Number,
    required: true,
    min: 0
  },
  discount_price: {
    type: Number,
    default: 0,
    min: 0
  },
  payment_method: {
    type: String,
    enum: ['cash', 'bank_transfer', 'credit_card', 'momo', 'zalopay'],
    required: true
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  delivery_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Delivery',
    required: true
  },
  order_status_code: {
    type: String,
    ref: 'OrderStatus',
    required: true
  },
  payment_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Payment',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Order Details
const orderDetailSchema = new mongoose.Schema({
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  purchase_price: {
    type: Number,
    required: true,
    min: 0
  },
  original_price: {
    type: Number,
    required: true,
    min: 0
  },
  is_reviewed: {
    type: Boolean,
    default: false
  },
  order_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  color_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Color',
    required: true
  },
  storage_capacity_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StorageCapacity',
    required: true
  },
  promotion_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Promotion'
  }
}, {
  timestamps: true
});

// Schema cho Carts (giỏ hàng)
const cartSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Cart Details
const cartDetailSchema = new mongoose.Schema({
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  cart_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cart',
    required: true
  },
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  color_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Color',
    required: true
  },
  storage_capacity_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'StorageCapacity',
    required: true
  }
}, {
  timestamps: true
});

// Schema cho Reviews (đánh giá)
const reviewSchema = new mongoose.Schema({
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String,
    trim: true
  },
  is_active: {
    type: Boolean,
    default: true
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  order_detail_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'OrderDetail',
    required: true
  }
}, {
  timestamps: true
});

// Indexes đã được định nghĩa trong schema với { index: true }
// Không cần tạo thêm indexes ở đây

// Tạo models
const Role = mongoose.model('Role', roleSchema);
const Province = mongoose.model('Province', provinceSchema);
const District = mongoose.model('District', districtSchema);
const Ward = mongoose.model('Ward', wardSchema);
const Address = mongoose.model('Address', addressSchema);
const User = mongoose.model('User', userSchema);
const UserAddress = mongoose.model('UserAddress', userAddressSchema);
const Category = mongoose.model('Category', categorySchema);
const Color = mongoose.model('Color', colorSchema);
const StorageCapacity = mongoose.model('StorageCapacity', storageCapacitySchema);
const Product = mongoose.model('Product', productSchema);
const ProductColor = mongoose.model('ProductColor', productColorSchema);
const ProductVariant = mongoose.model('ProductVariant', productVariantSchema);
const Promotion = mongoose.model('Promotion', promotionSchema);
const ProductColorPromotion = mongoose.model('ProductColorPromotion', productColorPromotionSchema);
const Payment = mongoose.model('Payment', paymentSchema);
const OrderStatus = mongoose.model('OrderStatus', orderStatusSchema);
const Delivery = mongoose.model('Delivery', deliverySchema);
const Order = mongoose.model('Order', orderSchema);
const OrderDetail = mongoose.model('OrderDetail', orderDetailSchema);
const Cart = mongoose.model('Cart', cartSchema);
const CartDetail = mongoose.model('CartDetail', cartDetailSchema);
const Review = mongoose.model('Review', reviewSchema);

module.exports = {
  Role,
  Province,
  District,
  Ward,
  Address,
  User,
  UserAddress,
  Category,
  Color,
  StorageCapacity,
  Product,
  ProductColor,
  ProductVariant,
  Promotion,
  ProductColorPromotion,
  Payment,
  OrderStatus,
  Delivery,
  Order,
  OrderDetail,
  Cart,
  CartDetail,
  Review
};
