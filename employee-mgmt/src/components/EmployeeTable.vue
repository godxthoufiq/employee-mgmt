<template>
  <div class="card shadow-sm border-0">
    <div class="card-header bg-white border-bottom d-flex justify-content-between align-items-center py-3">
      <h5 class="mb-0 text-primary fw-bold">
        <i class="bi bi-table me-2"></i>Employee Records
        <span class="badge bg-primary ms-2">{{ employees.length }}</span>
      </h5>
      <div class="d-flex gap-2 align-items-center">
        <input
          v-model="search"
          type="text"
          class="form-control form-control-sm"
          placeholder="Search employees..."
          style="width: 220px"
        />
      </div>
    </div>

    <div class="card-body p-0">
      <!-- Loading State -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-primary"></div>
        <p class="mt-2 text-muted">Loading employees...</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredEmployees.length === 0" class="text-center py-5 text-muted">
        <i class="bi bi-people fs-1 d-block mb-2"></i>
        <p>{{ search ? 'No employees match your search.' : 'No employees found. Add your first employee above!' }}</p>
      </div>

      <!-- Table -->
      <div v-else class="table-responsive">
        <table class="table table-hover align-middle mb-0">
          <thead class="table-light">
            <tr>
              <th class="ps-4">#</th>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Designation</th>
              <th>Department</th>
              <th>Salary</th>
              <th class="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(employee, index) in filteredEmployees" :key="employee.id">
              <td class="ps-4 text-muted">{{ index + 1 }}</td>
              <td>
                <span class="badge bg-light text-dark border font-monospace">{{ employee.id }}</span>
              </td>
              <td>
                <div class="d-flex align-items-center gap-2">
                  <div class="avatar-circle bg-primary text-white">
                    {{ getInitials(employee.name) }}
                  </div>
                  <span class="fw-semibold">{{ employee.name }}</span>
                </div>
              </td>
              <td>{{ employee.designation }}</td>
              <td>
                <span class="badge rounded-pill" :class="getDeptBadgeClass(employee.department)">
                  {{ employee.department }}
                </span>
              </td>
              <td class="fw-semibold text-success">{{ formatSalary(employee.salary) }}</td>
              <td class="text-center">
                <button
                  class="btn btn-sm btn-outline-primary me-1"
                  @click="$emit('edit', employee)"
                  title="Edit"
                >
                  <i class="bi bi-pencil"></i>
                </button>
                <button
                  class="btn btn-sm btn-outline-danger"
                  @click="confirmDelete(employee)"
                  title="Delete"
                >
                  <i class="bi bi-trash"></i>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- Delete Confirmation Modal -->
  <div class="modal fade" id="deleteModal" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header border-0">
          <h5 class="modal-title text-danger"><i class="bi bi-exclamation-triangle me-2"></i>Confirm Delete</h5>
          <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body">
          Are you sure you want to delete <strong>{{ employeeToDelete?.name }}</strong>? This action cannot be undone.
        </div>
        <div class="modal-footer border-0">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
          <button type="button" class="btn btn-danger" @click="deleteConfirmed" :disabled="deleting">
            <span v-if="deleting" class="spinner-border spinner-border-sm me-1"></span>
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { Modal } from 'bootstrap'

export default {
  name: 'EmployeeTable',
  props: {
    employees: { type: Array, default: () => [] },
    loading: { type: Boolean, default: false }
  },
  emits: ['edit', 'delete'],
  data() {
    return {
      search: '',
      employeeToDelete: null,
      deleting: false,
      modal: null
    }
  },
  computed: {
    filteredEmployees() {
      const q = this.search.toLowerCase()
      if (!q) return this.employees
      return this.employees.filter(e =>
        e.name.toLowerCase().includes(q) ||
        e.designation.toLowerCase().includes(q) ||
        e.department.toLowerCase().includes(q)
      )
    }
  },
  mounted() {
    this.modal = new Modal(document.getElementById('deleteModal'))
  },
  methods: {
    getInitials(name) {
      return name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || '?'
    },
    formatSalary(salary) {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(salary)
    },
    getDeptBadgeClass(dept) {
      const map = {
        'Engineering': 'bg-primary bg-opacity-10 text-primary',
        'Human Resources': 'bg-success bg-opacity-10 text-success',
        'Finance': 'bg-warning bg-opacity-10 text-warning',
        'Marketing': 'bg-info bg-opacity-10 text-info',
        'Operations': 'bg-secondary bg-opacity-10 text-secondary',
        'Sales': 'bg-danger bg-opacity-10 text-danger',
        'IT Support': 'bg-dark bg-opacity-10 text-dark',
        'Legal': 'bg-primary bg-opacity-10 text-primary'
      }
      return map[dept] || 'bg-secondary bg-opacity-10 text-secondary'
    },
    confirmDelete(employee) {
      this.employeeToDelete = employee
      this.modal.show()
    },
    async deleteConfirmed() {
      this.deleting = true
      this.$emit('delete', this.employeeToDelete.id)
      this.modal.hide()
      this.deleting = false
      this.employeeToDelete = null
    }
  }
}
</script>

<style scoped>
.avatar-circle {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  flex-shrink: 0;
}
</style>
