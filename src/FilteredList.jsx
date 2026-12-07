import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            search: "",
            type: "All" // Add this line
        };
    }

    onSearch = (event) => {
        this.setState({ search: event.target.value.trim().toLowerCase() });
    }

    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    }

    filtered = (item) => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search);
        const matchesType = this.state.type === "All" || item.type === this.state.type;
        return matchesSearch && matchesType;
    }

    render() {
        const items = this.props.items || [];
        const filtered = [];

        for (let i = 0; i < items.length; i++) {
            if (this.filtered(items[i])) {
                filtered.push(items[i]);
            }
        }

        return (
            <div>
                <input
                    type="text"
                    placeholder="Search"
                    onChange={this.onSearch}
                />
                <DropdownButton id="produce-type" title="Filter" onSelect={this.onFilter}>
                    <MenuItem eventKey="All">All</MenuItem>
                    <MenuItem eventKey="Fruit">Fruit</MenuItem>
                    <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                </DropdownButton>
                <List items={filtered} />
            </div>
        );
    }
}

export default FilteredList;