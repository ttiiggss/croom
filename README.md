# Nostr Classroom

A decentralized classroom management system built on the Nostr protocol, resembling Google Classroom's interface and functionality.

## Features

- **Decentralized Authentication**: Uses NIP-07 browser extensions for secure Nostr authentication
- **Class Management**: Create and manage classes with descriptions and subjects
- **Assignment System**: Create assignments with due dates and descriptions
- **Relay Network**: Connects to multiple Nostr relays including `wss://tigs.nostr1.com` as primary
- **Responsive Design**: Modern, Google Classroom-inspired UI that works on all devices
- **Data Persistence**: Stores data both locally and on Nostr relays

## Getting Started

### Prerequisites

1. **Nostr Browser Extension**: Install a NIP-07 compatible browser extension such as:
   - [Alby](https://getalby.com/) (Recommended)
   - [nos2x](https://github.com/fiatjaf/nos2x)
   - [Flamingo](https://flamingo.me/)

2. **Web Server**: You'll need to serve the files through a web server (not just open `index.html` directly)

### Installation

1. Clone or download this repository
2. Serve the files using any web server:

   ```bash
   # Using Python (if installed)
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   
   # Using PHP (if installed)
   php -S localhost:8000
   ```

3. Open your browser and navigate to `http://localhost:8000`

### Usage

1. **Login**: Click "Connect with Nostr Extension" to authenticate using your Nostr browser extension
2. **Create Classes**: Use the "Create Class" button to add new classes
3. **Manage Assignments**: Create assignments for your classes with due dates
4. **Navigate**: Use the sidebar to switch between Home, Classes, Calendar, and Assignments

## Nostr Integration

This application leverages the Nostr protocol for:

- **Authentication**: Uses NIP-07 for secure browser-based authentication
- **Data Storage**: Stores classes and assignments as Nostr events
- **Relay Network**: Connects to multiple relays for redundancy and decentralization

### Relay Configuration

The application connects to the following relays:
- `wss://tigs.nostr1.com` (Primary)
- `wss://relay.damus.io`
- `wss://nos.lol`
- `wss://relay.snort.social`
- `wss://relay.nostr.band`

### Event Types

- **Classes**: Stored as kind 30030 (Addressable/Replaceable events)
- **Assignments**: Stored as kind 30031 (Addressable/Replaceable events)
- **User Profiles**: Uses standard kind 0 metadata events

## Technical Details

### NIP Compliance

This application implements or uses:
- **NIP-01**: Basic protocol flow and event structure
- **NIP-07**: Browser extension authentication

### Architecture

- **Frontend**: Vanilla JavaScript, HTML, CSS
- **Authentication**: NIP-07 browser extensions
- **Data Layer**: Nostr events with local storage fallback
- **Styling**: Google Classroom-inspired Material Design

### File Structure

```
nostr-classroom/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling (Material Design inspired)
├── app.js             # Main application logic
└── README.md          # This file
```

## Development

### Adding Features

The application is structured to be easily extensible:

1. **New Event Types**: Add new kinds for additional features
2. **UI Components**: Add new sections to the main content area
3. **Relay Integration**: Extend the relay management for real-time updates

### Customization

- **Styling**: Modify `styles.css` to change the appearance
- **Relays**: Update the relay list in `app.js`
- **Features**: Add new sections and functionality in the main class

## Security Considerations

- Never store private keys in the application
- All signing is handled by the browser extension
- Data is stored on public Nostr relays (consider encryption for sensitive data)
- Always verify events before processing

## Browser Compatibility

- Modern browsers with WebSocket support
- Requires NIP-07 compatible browser extension
- Responsive design works on mobile and desktop

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test with a Nostr browser extension
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Acknowledgments

- Built on the [Nostr protocol](https://github.com/nostr-protocol/nostr)
- Inspired by Google Classroom's user interface
- Uses Material Design principles and icons
- Thanks to the Nostr community for the decentralized web vision

## Support

For issues or questions:
1. Check the browser console for error messages
2. Ensure your Nostr extension is properly configured
3. Verify relay connectivity
4. Open an issue in the repository

## Future Enhancements

- Real-time collaboration features
- File sharing and submissions
- Grading system
- Calendar integration
- Mobile application
- Advanced encryption for private classes
