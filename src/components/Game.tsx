import React from 'react';

interface ParagraphSentence {
  text: string;
  speakerId: string;
}

interface Paragraph {
  sentences: ParagraphSentence[];
}

interface GameState {
  paragraphs: Paragraph[];
  newSentence: string;
  startNewParagraph: boolean;
}

class Game extends React.Component<{}, GameState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      paragraphs: [
        {
          sentences: [
            { text: 'The sun dipped below the horizon, painting the sky in shades of orange and pink.', speakerId: 'testSpeaker' },
            { text: 'A lone wolf howled at the moon, its cry echoing through the silent forest.', speakerId: 'testSpeaker' },
            { text: 'She walked along the beach, the waves gently lapping at her feet.', speakerId: 'testSpeaker' },
          ],
        },
      ],
      newSentence: '',
      startNewParagraph: false,
    };
  }

  handleInputChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    this.setState({ newSentence: event.target.value });
  };

  handleSendMessage = () => {
    const text = this.state.newSentence.trim();
    if (text !== '' && text.length >= 30) {
      const newSentence: ParagraphSentence = { text, speakerId: 'testSpeaker' };
      this.setState((prevState) => {
        const paragraphs = [...prevState.paragraphs];
        if (prevState.startNewParagraph || paragraphs.length === 0) {
          paragraphs.push({ sentences: [newSentence] });
        } else {
          const lastIndex = paragraphs.length - 1;
          const lastParagraph = { ...paragraphs[lastIndex] };
          lastParagraph.sentences = [...lastParagraph.sentences, newSentence];
          paragraphs[lastIndex] = lastParagraph;
        }
        return { paragraphs, newSentence: '' };
      });
    }
  };

  handleToggleStartNewParagraph = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ startNewParagraph: event.target.checked });
  };

  render() {
    return (
      <div className="bg-neutral min-h-screen flex flex-col font-sans">
        <header className="p-4 text-center">
          <h1 className="text-3xl font-bold text-black tracking-wider">Baat Ka Batangad</h1>
          <div className="w-24 h-1 bg-gray-700 mx-auto mt-2"></div>
        </header>

        <main className="flex-grow p-2 overflow-y-auto">
          <div className="space-y-0 max-w-4xl mx-auto">
            {this.state.paragraphs.map((paragraph, paragraphIndex) => (
              <div key={paragraphIndex} className="p-1 py-2 rounded-lg text-lg">
                <p className="text-black">
                  {paragraph.sentences.map((sentence, sentenceIndex) => (
                    <span key={sentenceIndex} id={sentence.speakerId} className='hover:text-blue-500 cursor-pointer hover:bg-blue-500/10 py-0.5 rounded-sm'>
                      {sentence.text}{' '}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </main>

        <footer className="bg-white p-4 shadow-inner">
          <div className="flex items-center space-x-4 max-w-4xl mx-auto">
            <textarea
              className="flex-grow p-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              rows={1}
              placeholder="Write your sentence (min. 30 characters)..."
              value={this.state.newSentence}
              onChange={this.handleInputChange}
            ></textarea>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="newParagraph"
                checked={this.state.startNewParagraph}
                onChange={this.handleToggleStartNewParagraph}
              />
              <label htmlFor="newParagraph" className="text-sm text-gray-700">Start new paragraph</label>
            </div>
            <button
              className="bg-blue-600 text-white font-bold py-4 px-6 rounded-lg hover:bg-blue-700 transition shadow-md"
              onClick={this.handleSendMessage}
            >
              Send
            </button>
          </div>
        </footer>
      </div>
    );
  }
}

export default Game;
