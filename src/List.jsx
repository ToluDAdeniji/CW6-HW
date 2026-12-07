import React, { Component } from 'react';

class List extends Component {
    render() {
        return (
            <div>
                {this.props.items.map(item => (
                    <li key={item.name}>{item.name}</li>
                ))}
            </div>
        );
    }
}

export default List;