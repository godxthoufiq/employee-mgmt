<template>
  <div class="card shadow-sm border-0 mb-4">
    <div class="card-header bg-primary text-white">
      <h5 class="mb-0">
        <i class="bi" :class="isEditing ? 'bi-pencil-square' : 'bi-person-plus-fill'"></i>
        {{ isEditing ? 'Edit Employee' : 'Add New Employee' }}
      </h5>
    </div>
    <div class="card-body">
      <form @submit.prevent="handleSubmit">
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label fw-semibold">Employee Name <span class="text-danger">*</span></label>
            <input
              v-model="form.name"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': errors.name }"
              placeholder="Enter full name"
            />
            <div class="invalid-feedback">{{ errors.name }}</div>
          </div>

          <div class="col-md-6">
            <label class="form-label fw-semibold">Designation <span class="text-danger">*</span></label>
            <input
              v-model="form.designation"
              type="text"
              class="form-control"
              :class="{ 'is-invalid': errors.designation }"
              placeholder="e.g. Software Engineer"
            />
            <div class="invalid-feedback">{{ errors.designation }}</div>
          </div>

          <div class="col-md-6">
            <label class="form-label fw-semibold">Department <span class="text-danger">*</span></label>
            <select
              v-model="form.department"
              class="form-select"
              :class="{ 'is-invalid': errors.department }"
            >
              <option value="">-- Select Department --</option>
              <option v-for="dept in departments" :key="dept" :value="dept">{{ dept }}</option>
            </select>
            <div class="invalid-feedback">{{ errors.department }}</div>
          </div>

          <div class="col-md-6">
            <label class="form-label fw-semibold">Salary (₹) <span class="text-danger">*</span></label>
            <div class="input-group">
              <span class="input-group-text">₹</span>
              <input
                v-model.number="form.salary"
                type="number"
                class="form-control"
                :class="{ 'is-invalid': errors.salary }"
                placeholder="e.g. 50000"
                min="0"
              />
              <div class="invalid-feedback">{{ errors.salary }}</div>
            </div>
          </div>
        </div>

        <div class="mt-4 d-flex gap-2">
          <button type="submit" class="btn btn-primary" :disabled="loading">
            <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
            {{ isEditing ? 'Update Employee' : 'Add Employee' }}
          </button>
          <button v-if="isEditing" type="button" class="btn btn-outline-secondary" @click="cancelEdit">
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  name: 'EmployeeForm',
  props: {
    editEmployee: { type: Object, default: null },
    loading: { type: Boolean, default: false }
  },
  emits: ['submit', 'cancel'],
  data() {
    return {
      form: { name: '', designation: '', department: '', salary: '' },
      errors: {},
      departments: ['Engineering', 'Human Resources', 'Finance', 'Marketing', 'Operations', 'Sales', 'IT Support', 'Legal']
    }
  },
  computed: {
    isEditing() {
      return !!this.editEmployee
    }
  },
  watch: {
    editEmployee: {
      immediate: true,
      handler(val) {
        if (val) {
          this.form = { name: val.name, designation: val.designation, department: val.department, salary: val.salary }
        } else {
          this.resetForm()
        }
      }
    }
  },
  methods: {
    validate() {
      this.errors = {}
      if (!this.form.name.trim()) this.errors.name = 'Name is required'
      if (!this.form.designation.trim()) this.errors.designation = 'Designation is required'
      if (!this.form.department) this.errors.department = 'Department is required'
      if (!this.form.salary || this.form.salary <= 0) this.errors.salary = 'Enter a valid salary'
      return Object.keys(this.errors).length === 0
    },
    handleSubmit() {
      if (!this.validate()) return
      this.$emit('submit', { ...this.form })
      if (!this.isEditing) this.resetForm()
    },
    cancelEdit() {
      this.resetForm()
      this.$emit('cancel')
    },
    resetForm() {
      this.form = { name: '', designation: '', department: '', salary: '' }
      this.errors = {}
    }
  }
}
</script>
