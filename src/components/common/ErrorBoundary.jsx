import { Component } from 'react'
import { Link } from 'react-router-dom'
import { Button } from './UI'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch() {}

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-boundary">
          <h1>Something went wrong</h1>
          <p>The page could not be loaded. Please try again.</p>
          <Link to="/"><Button>Return to ShopEase</Button></Link>
        </main>
      )
    }
    return this.props.children
  }
}
