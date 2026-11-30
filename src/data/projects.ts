export interface Project {
  title: string
  description: string
  image: string
  link: string
  linkLabel: string
  tags: string[]
}

export const projects: Project[] = [
  {
    title: 'SIGMA - AI Multi-Agent Trading System',
    description: 'An AI-powered multi-agent trading analysis system featuring 6 specialized agents orchestrated with LangGraph. Built with FastAPI backend, React/TypeScript frontend, and Claude AI integration for real-time stock analysis.',
    image: '/images/projects/sigma.png',
    link: 'https://github.com/sinhaarya04/-IGMA',
    linkLabel: 'View on GitHub',
    tags: ['LangGraph', 'FastAPI', 'React', 'Claude AI'],
  },
  {
    title: 'Volatility-Adjusted Return Prediction',
    description: 'A supervised ML trading strategy predicting 5-day forward volatility-adjusted returns using LightGBM. Combines 65 features including technical indicators and options data with time-series cross-validation.',
    image: '/images/projects/volatility-prediction.png',
    link: 'https://github.com/sinhaarya04/Volatility-Adjusted-Short-Term-Return-Prediction',
    linkLabel: 'View on GitHub',
    tags: ['LightGBM', 'Python', 'Options', 'Backtesting'],
  },
  {
    title: 'SeeThrough - Dark Pattern Detector',
    description: 'A retro Windows 95-styled financial guardian detecting dark patterns on checkout pages. Features AI-powered OCR, SHA-256 signed evidence capture. Winner of "Best Financial Hack".',
    image: '/images/projects/seethrough.png',
    link: 'https://github.com/sinhaarya04/SeeThroughBU',
    linkLabel: 'View on GitHub',
    tags: ['FastAPI', 'React', 'Tesseract', 'Hackathon Winner'],
  },
  {
    title: 'Monte Carlo Correlation Breakdown',
    description: 'A Python library simulating correlation breakdown during financial crises using Monte Carlo simulation with a 3-state Markov regime switching model. Demonstrates 82% portfolio volatility jump during regime transitions.',
    image: '/images/projects/monte-carlo-regimes.png',
    link: 'https://github.com/sinhaarya04/MonteCarlo_Regimes',
    linkLabel: 'View on GitHub',
    tags: ['Monte Carlo', 'Markov', 'Risk', 'Python'],
  },
  {
    title: 'Unsupervised Trading Strategy',
    description: 'A quantitative trading strategy using KMeans clustering on S&P 500 stocks. Implements Fama-French 5-factor model, portfolio optimization via Max Sharpe ratio, and comprehensive backtesting.',
    image: '/images/projects/trading-strategy.png',
    link: 'https://github.com/sinhaarya04/UnsupervisedTradingStrategy',
    linkLabel: 'View on GitHub',
    tags: ['KMeans', 'Fama-French', 'Sharpe Ratio', 'Python'],
  },
  {
    title: 'News Sentiment Analysis for S&P 500',
    description: 'A sentiment analysis project processing financial news to extract market sentiment for S&P 500 stocks using NLP and machine learning to predict market movements.',
    image: '/images/projects/sentiment-analysis.png',
    link: 'https://github.com/sinhaarya04/NewsSentimentAnalysis',
    linkLabel: 'View on GitHub',
    tags: ['NLP', 'Sentiment', 'ML', 'Python'],
  },
  {
    title: 'Yield Curve Analysis Package',
    description: 'A Python package published on PyPI for comprehensive U.S. Treasury yield curve analysis. Downloads real-time data from FRED, fits Nelson-Siegel-Svensson models, and calculates forward rates and duration.',
    image: '/images/projects/yieldcurve.png',
    link: 'https://github.com/sinhaarya04/YieldCurve',
    linkLabel: 'View on GitHub',
    tags: ['PyPI', 'FRED', 'Fixed Income', 'Python'],
  },
  {
    title: 'Birkin Fund - Alternative Asset Analysis',
    description: 'A quantitative analysis framework evaluating Hermes Birkin handbags as an alternative asset class with LightGBM fair-value prediction and S&P 500 alpha comparison.',
    image: '/images/projects/birkin-fund.png',
    link: 'https://github.com/sinhaarya04/BIRKINORS-P',
    linkLabel: 'View on GitHub',
    tags: ['LightGBM', 'Alt Assets', 'Alpha', 'Python'],
  },
  {
    title: 'Pehla School - Tutoring Platform',
    description: 'An educational platform connecting tutors with students, featuring scheduling and student management tools. Built for the HackMIT hackathon.',
    image: '/images/projects/pehlaschool.png',
    link: 'https://github.com/sinhaarya04/hackmit-pehla_school',
    linkLabel: 'View on GitHub',
    tags: ['HackMIT', 'EdTech', 'Full Stack'],
  },
  {
    title: 'Nifty-50 Investment Dashboard',
    description: 'An interactive dashboard for analyzing equal-weighted Nifty 50 portfolio performance, featuring data visualization with Plotly and YFinance API integration.',
    image: '/images/projects/nifty.png',
    link: 'https://github.com/Aditya292248/Nifty-50-Investment-Dashboard',
    linkLabel: 'View on GitHub',
    tags: ['Plotly', 'YFinance', 'Dashboard', 'Python'],
  },
  {
    title: 'Brain Tumor Segmentation (BRATS)',
    description: 'A deep learning model utilizing U-Net architecture for semantic segmentation of brain tumors from MRI scans, developed for a Kaggle competition.',
    image: '/images/projects/brats.png',
    link: 'https://www.kaggle.com/code/aditya6704/notebookf355ee2d60',
    linkLabel: 'View on Kaggle',
    tags: ['U-Net', 'Deep Learning', 'Medical', 'Kaggle'],
  },
  {
    title: 'Quantitative Trading Challenges',
    description: 'A collection of quantitative trading strategies covering meme stock analysis, QQQ trading strategies, and options strategies with comprehensive backtesting.',
    image: '/images/projects/quant-challenges.png',
    link: 'https://github.com/sinhaarya04/QUANTCHALLENGES',
    linkLabel: 'View on GitHub',
    tags: ['Options', 'Backtesting', 'Quant', 'Python'],
  },
]
