<template>
  <div>
    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
      <div class="container">
        <a class="navbar-brand fw-bold fs-4" href="#">
          <i class="bi bi-building me-2"></i>EMS Portal
        </a>
        <span class="navbar-text text-white-50 small">
          Chaitanya Bharathi Institute of Technology
        </span>
      </div>
    </nav>

    <div class="container py-4">
      <!-- Alert Messages -->
      <div v-if="alert.message" :class="`alert alert-${alert.type} alert-dismissible fade show`" role="alert">
        <i class="bi" :class="alert.type === 'success' ? 'bi-check-circle me-2' : 'bi-exclamation-circle me-2'"></i>
        {{ alert.message }}
        <button type="button" class="btn-close" @click="alert.message = ''"></button>
      </div>

      <!-- Stats Row -->
      <div class="row g-3 mb-4">
        <div class="col-6 col-md-3">
          <div class="card border-0 shadow-sm text-center py-3">
            <div class="fs-3 fw-bold text-primary">{{ employees.length }}</div>
            <div class="text-muted small">Total Employees</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card border-0 shadow-sm text-center py-3">
            <div class="fs-3 fw-bold text-success">{{ departments.length }}</div>
            <div class="text-muted small">Departments</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card border-0 shadow-sm text-center py-3">
            <div class="fs-3 fw-bold text-warning">{{ formatShortSalary(avgSalary) }}</div>
            <div class="text-muted small">Avg Salary</div>
          </div>
        </div>
        <div class="col-6 col-md-3">
          <div class="card border-0 shadow-sm text-center py-3">
            <div class="fs-3 fw-bold text-info">{{ formatShortSalary(totalPayroll) }}</div>
            <div class="text-muted small">Total Payroll</div>
          </div>
        </div>
      </div>

      <!-- Form -->
      <EmployeeForm
        :edit-employee="editingEmployee"
        :loading="formLoading"
        @submit="handleFormSubmit"
        @cancel="editingEmployee = null"
      />

      <!-- Table -->
      <EmployeeTable
        :employees="employees"
        :loading="tableLoading"
        @edit="startEdit"
        @delete="deleteEmployee"
      />
    </div>

    <!-- Footer -->
    <footer class="bg-light border-top mt-5 py-3 text-center text-muted small">
      Employee Management System &mdash; WP Assignment II, 2025-26 &bull; CBIT Hyderabad
    </footer>
  </div>
</template>

<script>
import EmployeeForm from './components/EmployeeForm.vue'
import EmployeeTable from './components/EmployeeTable.vue'
import employeeApi from './api/employeeApi.js'

export default {
  name: 'App',
  components: { EmployeeForm, EmployeeTable },

  data() {
    return {
      employees: [],
      editingEmployee: null,
      formLoading: false,
      tableLoading: false,
      alert: { message: '', type: 'success' }
    }
  },

  computed: {
    departments() {
      return [...new Set(this.employees.map(e => e.department).filter(Boolean))]
    },
    avgSalary() {
      if (!this.employees.length) return 0
      return this.employees.reduce((sum, e) => sum + Number(e.salary || 0), 0) / this.employees.length
    },
    totalPayroll() {
      return this.employees.reduce((sum, e) => sum + Number(e.salary || 0), 0)
    }
  },

  mounted() {
    this.fetchEmployees()
  },

  methods: {
    showAlert(message, type = 'success') {
      this.alert = { message, type }
      setTimeout(() => { this.alert.message = '' }, 4000)
    },

    async fetchEmployees() {
      this.tableLoading = true
      try {
        const res = await employeeApi.getAllEmployees()
        this.employees = res.data
      } catch (err) {
        this.showAlert('Failed to load employees. Check your API endpoint.', 'danger')
      } finally {
        this.tableLoading = false
      }
    },

    async handleFormSubmit(formData) {
      this.formLoading = true
      try {
        if (this.editingEmployee) {
          const res = await employeeApi.updateEmployee(this.editingEmployee.id, formData)
          const idx = this.employees.findIndex(e => e.id === this.editingEmployee.id)
          if (idx !== -1) this.employees[idx] = res.data
          this.editingEmployee = null
          this.showAlert('Employee updated successfully!')
        } else {
          const res = await employeeApi.createEmployee(formData)
          this.employees.push(res.data)
          this.showAlert('Employee added successfully!')
        }
      } catch (err) {
        this.showAlert('Operation failed. Please try again.', 'danger')
      } finally {
        this.formLoading = false
      }
    },

    startEdit(employee) {
      this.editingEmployee = { ...employee }
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },

    async deleteEmployee(id) {
      try {
        await employeeApi.deleteEmployee(id)
        this.employees = this.employees.filter(e => e.id !== id)
        this.showAlert('Employee deleted successfully!')
      } catch (err) {
        this.showAlert('Failed to delete employee.', 'danger')
      }
    },

    formatShortSalary(val) {
      if (val >= 100000) return '₹' + (val / 100000).toFixed(1) + 'L'
      if (val >= 1000) return '₹' + (val / 1000).toFixed(0) + 'K'
      return '₹' + val
    }
  }
}
</script>

<style>
body {
  background-color: #f8f9fa;
}
</style>
