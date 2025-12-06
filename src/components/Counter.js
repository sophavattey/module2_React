import React, { Component } from "react";

export default class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
    this.increment = this.increment.bind(this);
  }

  increment() {
    this.setState({
      count: this.state.count + 1,
    });
  }
  render() {
    return (
      <>
        <div>Click the button to increase the number</div>
        <h2>{this.state.count}</h2>
        <button onClick={this.increment}>Increment</button>
      </>
    );
  }
}
