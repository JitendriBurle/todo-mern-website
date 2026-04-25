import { Search, Filter, SortAsc } from 'lucide-react';

const FiltersBar = ({ filters, onFilterChange }) => {
  return (
    <div className="filters-bar card">
      <div className="search-box">
        <Search size={18} />
        <input
          type="text"
          name="search"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={onFilterChange}
        />
      </div>
      <div className="filter-group">
        <Filter size={18} />
        <select name="completed" value={filters.completed} onChange={onFilterChange}>
          <option value="all">All Status</option>
          <option value="false">Pending</option>
          <option value="true">Completed</option>
        </select>
        <select name="priority" value={filters.priority} onChange={onFilterChange}>
          <option value="">All Priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <SortAsc size={18} />
        <select name="sort" value={filters.sort} onChange={onFilterChange}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="dueDate">Due Date</option>
          <option value="priority-desc">Priority (High-Low)</option>
        </select>
      </div>
    </div>
  );
};

export default FiltersBar;
