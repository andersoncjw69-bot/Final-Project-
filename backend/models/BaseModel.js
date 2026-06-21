class BaseModel {
  constructor(data) {
    Object.assign(this, data);
    if (!this.id) this.id = Math.random().toString(36).substr(2, 9);
    this._id = this.id;
    if (!this.createdAt) this.createdAt = new Date();
  }
  
  async save() {
    const index = this.constructor.store.findIndex(item => item.id === this.id);
    if (index >= 0) {
      this.constructor.store[index] = this;
    } else {
      this.constructor.store.push(this);
    }
    return this;
  }

  static findById(id) {
    const item = this.store.find(item => item.id === id || item._id === id) || null;
    return {
      select: (fields) => {
        if (!item) return Promise.resolve(null);
        if (fields === '-password') {
          const clone = { ...item };
          delete clone.password;
          return Promise.resolve(clone);
        }
        return Promise.resolve(item);
      },
      then: (resolve) => resolve(item)
    };
  }

  static findOne(query) {
    const keys = Object.keys(query);
    const item = this.store.find(item => keys.every(k => item[k] === query[k])) || null;
    return Promise.resolve(item);
  }

  static find(query = {}) {
    const keys = Object.keys(query);
    let results = this.store.filter(item => keys.every(k => item[k] === query[k]));
    
    return {
      sort: (sortObj) => {
        if (sortObj.createdAt === -1) {
          results.sort((a, b) => b.createdAt - a.createdAt);
        }
        return Promise.resolve(results);
      },
      then: (resolve) => resolve(results)
    };
  }
}

module.exports = BaseModel;
