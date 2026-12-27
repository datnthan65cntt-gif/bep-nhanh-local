(function (w) {
  'use strict'; w.BNL = w.BNL || {}; var prefix = 'bnl_';
  function valid(key, value) { if (key === 'cart' || key === 'orders' || key === 'tickets') return Array.isArray(value); if (key === 'coupon' || key === 'zone') return typeof value === 'string'; return value && typeof value === 'object' && !Array.isArray(value); }
  w.BNL.store = {
    get: function (key, fallback) { try { var raw = w.localStorage.getItem(prefix+key); if (!raw) return fallback; var value = JSON.parse(raw); return valid(key,value) ? value : fallback; } catch (e) { return fallback; } },
    set: function (key, value) { try { w.localStorage.setItem(prefix+key, JSON.stringify(value)); return true; } catch (e) { return false; } },
    clear: function () { try { ['cart','orders','tickets','customer','coupon','zone'].forEach(function(k){w.localStorage.removeItem(prefix+k);}); return true; } catch(e) { return false; } }
  };
})(window);
