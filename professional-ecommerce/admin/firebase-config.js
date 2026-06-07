// 🔥 SUPABASE CONFIGURATION
const SUPABASE_URL = 'https://prwniltnnnentdknnctk.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_BrTgkESqRVH09KN6EZ5peA_QpV4jWQO';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
let currentUserEmail = null;

// ============ CART (Cloud Sync - Cross Device) ============
async function loadCartFromCloud() {
    if (!currentUserEmail) return [];
    try {
        const { data, error } = await supabase
            .from('carts')
            .select('*')
            .eq('user_email', currentUserEmail)
            .single();
        if (!error && data) {
            const cart = data.items || [];
            localStorage.setItem('cart', JSON.stringify(cart));
            return cart;
        }
    } catch (err) { console.error('Cart load error:', err); }
    return JSON.parse(localStorage.getItem('cart') || '[]');
}

async function saveCartToCloud(cart) {
    if (!currentUserEmail) return false;
    try {
        const { error } = await supabase
            .from('carts')
            .upsert({ 
                user_email: currentUserEmail, 
                items: cart,
                updated_at: new Date().toISOString()
            });
        if (!error) {
            localStorage.setItem('cart', JSON.stringify(cart));
            window.dispatchEvent(new StorageEvent('storage', { key: 'cart' }));
            return true;
        }
    } catch (err) { console.error('Cart save error:', err); }
    return false;
}

// Set current user when logged in
function setCurrentUser(email) {
    currentUserEmail = email;
    if (email) {
        loadCartFromCloud();
    }
}

// ============ PRODUCTS (Cloud Sync) ============
async function loadProducts() {
    try {
        const { data, error } = await supabase.from('products').select('*');
        if (!error && data) {
            localStorage.setItem('products', JSON.stringify(data));
            return data;
        }
    } catch (err) { console.error('Error:', err); }
    return JSON.parse(localStorage.getItem('products') || '[]');
}

async function saveProduct(product) {
    try {
        const { error } = await supabase.from('products').upsert(product);
        if (!error) {
            await loadProducts();
            window.dispatchEvent(new StorageEvent('storage', { key: 'products' }));
            return true;
        }
    } catch (err) { console.error('Error:', err); }
    return false;
}

async function deleteProduct(productId) {
    try {
        const { error } = await supabase.from('products').delete().eq('id', productId);
        if (!error) {
            await loadProducts();
            window.dispatchEvent(new StorageEvent('storage', { key: 'products' }));
            return true;
        }
    } catch (err) { console.error('Error:', err); }
    return false;
}

// ============ CATEGORIES (Cloud Sync) ============
async function loadCategories() {
    try {
        const { data, error } = await supabase.from('categories').select('*');
        if (!error && data) {
            localStorage.setItem('categories', JSON.stringify(data));
            return data;
        }
    } catch (err) { console.error('Error:', err); }
    return JSON.parse(localStorage.getItem('categories') || '[]');
}

async function saveCategory(category) {
    try {
        if (category.id) {
            const { error } = await supabase.from('categories').update(category).eq('id', category.id);
            if (!error) { await loadCategories(); window.dispatchEvent(new StorageEvent('storage', { key: 'categories' })); return true; }
        } else {
            const { error } = await supabase.from('categories').insert(category);
            if (!error) { await loadCategories(); window.dispatchEvent(new StorageEvent('storage', { key: 'categories' })); return true; }
        }
    } catch (err) { console.error('Error:', err); }
    return false;
}

async function deleteCategory(categoryId) {
    try {
        const { error } = await supabase.from('categories').delete().eq('id', categoryId);
        if (!error) {
            await loadCategories();
            window.dispatchEvent(new StorageEvent('storage', { key: 'categories' }));
            return true;
        }
    } catch (err) { console.error('Error:', err); }
    return false;
}

// ============ ORDERS (Cloud Sync) ============
async function loadOrders() {
    try {
        const { data, error } = await supabase.from('orders').select('*');
        if (!error && data) {
            localStorage.setItem('orders', JSON.stringify(data));
            return data;
        }
    } catch (err) { console.error('Error:', err); }
    return JSON.parse(localStorage.getItem('orders') || '[]');
}

async function saveOrder(order) {
    try {
        const { error } = await supabase.from('orders').insert(order);
        if (!error) {
            await loadOrders();
            window.dispatchEvent(new StorageEvent('storage', { key: 'orders' }));
            return true;
        }
    } catch (err) { console.error('Error:', err); }
    return false;
}

async function updateOrderStatus(orderId, newStatus) {
    try {
        const { error } = await supabase.from('orders').update({ status: newStatus }).eq('id', orderId);
        if (!error) {
            await loadOrders();
            window.dispatchEvent(new StorageEvent('storage', { key: 'orders' }));
            return true;
        }
    } catch (err) { console.error('Error:', err); }
    return false;
}

// ============ BANNERS (Cloud Sync) ============
async function loadBanners() {
    try {
        const { data, error } = await supabase.from('banners').select('*');
        if (!error && data) {
            localStorage.setItem('banners', JSON.stringify(data));
            return data;
        }
    } catch (err) { console.error('Error:', err); }
    return JSON.parse(localStorage.getItem('banners') || '[]');
}

async function saveBanner(banner) {
    try {
        if (banner.id) {
            const { error } = await supabase.from('banners').update(banner).eq('id', banner.id);
            if (!error) { await loadBanners(); window.dispatchEvent(new StorageEvent('storage', { key: 'banners' })); return true; }
        } else {
            const { error } = await supabase.from('banners').insert(banner);
            if (!error) { await loadBanners(); window.dispatchEvent(new StorageEvent('storage', { key: 'banners' })); return true; }
        }
    } catch (err) { console.error('Error:', err); }
    return false;
}

async function deleteBanner(bannerId) {
    try {
        const { error } = await supabase.from('banners').delete().eq('id', bannerId);
        if (!error) {
            await loadBanners();
            window.dispatchEvent(new StorageEvent('storage', { key: 'banners' }));
            return true;
        }
    } catch (err) { console.error('Error:', err); }
    return false;
}

// ============ USERS (Cloud Sync) ============
async function loadUsers() {
    try {
        const { data, error } = await supabase.from('users').select('*');
        if (!error && data) {
            localStorage.setItem('users', JSON.stringify(data));
            return data;
        }
    } catch (err) { console.error('Error:', err); }
    return JSON.parse(localStorage.getItem('users') || '[]');
}

async function saveUser(user) {
    try {
        const { error } = await supabase.from('users').upsert(user);
        if (!error) {
            await loadUsers();
            window.dispatchEvent(new StorageEvent('storage', { key: 'users' }));
            return true;
        }
    } catch (err) { console.error('Error:', err); }
    return false;
}

// ============ ADMIN PASSWORD (Cloud Sync) ============
async function loadAdminPassword() {
    try {
        const { data, error } = await supabase.from('admin_settings').select('password').limit(1);
        if (!error && data && data.length > 0) {
            localStorage.setItem('admin_password', data[0].password);
            return data[0].password;
        }
    } catch (err) { console.error('Error:', err); }
    return 'admin123';
}

async function updateAdminPassword(newPassword) {
    try {
        const { error } = await supabase.from('admin_settings').update({ password: newPassword }).eq('id', 1);
        if (!error) {
            localStorage.setItem('admin_password', newPassword);
            return true;
        }
    } catch (err) { console.error('Error:', err); }
    return false;
}

// ============ WISHLIST (Cloud Sync) ============
async function loadWishlistFromCloud() {
    if (!currentUserEmail) return [];
    try {
        const { data, error } = await supabase
            .from('wishlists')
            .select('*')
            .eq('user_email', currentUserEmail)
            .single();
        if (!error && data) {
            const wishlist = data.items || [];
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            return wishlist;
        }
    } catch (err) { console.error('Wishlist load error:', err); }
    return JSON.parse(localStorage.getItem('wishlist') || '[]');
}

async function saveWishlistToCloud(wishlist) {
    if (!currentUserEmail) return false;
    try {
        const { error } = await supabase
            .from('wishlists')
            .upsert({ 
                user_email: currentUserEmail, 
                items: wishlist,
                updated_at: new Date().toISOString()
            });
        if (!error) {
            localStorage.setItem('wishlist', JSON.stringify(wishlist));
            window.dispatchEvent(new StorageEvent('storage', { key: 'wishlist' }));
            return true;
        }
    } catch (err) { console.error('Wishlist save error:', err); }
    return false;
}

// ============ INITIAL LOAD ============
async function initSupabase() {
    await loadProducts();
    await loadCategories();
    await loadOrders();
    await loadBanners();
    await loadUsers();
    await loadAdminPassword();
    
    // Set current user from localStorage
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
        currentUserEmail = userEmail;
        await loadCartFromCloud();
        await loadWishlistFromCloud();
    }
    console.log('✅ All data synced from cloud!');
}

initSupabase();