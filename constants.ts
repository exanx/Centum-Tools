import React from 'react';
import { Tool, ToolCategory } from './types';
import { 
  Calculator as CalcIcon, Type, Clock, Code, Shuffle, 
  Ruler, Activity, Mic, FileText, ListChecks, Palette, 
  Hash, Quote, Timer, Calendar, 
  Monitor, Camera, Speaker, Heart, Droplet, 
  Percent, DollarSign, Scale, Thermometer, Beaker, 
  Gauge, Map as MapIcon, Eye, Scissors, Wand2, BoxSelect, 
  AlignLeft, Hourglass, Globe, Battery, Music, Lock, Dices,
  Navigation, Gamepad2, Divide, Binary, Signal, Plus,
  ArrowRightLeft, ArrowDownAZ, Files, Diff, Link, Repeat,
  Zap, Wind, GaugeCircle, Utensils, Database, Key,
  Tag, FileCode, Unlock, UserPlus, CreditCard, Ticket,
  HelpCircle, User, Moon, Footprints, Smartphone,
  RotateCcw
} from 'lucide-react';
import * as Essentials from './tools/EssentialTools';
import * as Texts from './tools/TextTools';
import * as Converters from './tools/ConverterTools';
import * as Times from './tools/TimeTools';
import * as DateTools from './tools/DateTools';
import * as Randoms from './tools/RandomTools';
import * as Hardware from './tools/HardwareTools';
import * as MathTools from './tools/MathTools';
import * as DevTools from './tools/DevTools';
import * as HealthTools from './tools/HealthTools';
import * as GameTools from './tools/GameTools';

export const TOOLS: Tool[] = [
  // Essentials
  { id: 'calc', name: 'Calculator', description: 'Standard mathematical operations', icon: CalcIcon, category: ToolCategory.ESSENTIALS, component: Essentials.Calculator },
  { id: 'todo', name: 'To-Do List', description: 'Simple task manager', icon: ListChecks, category: ToolCategory.ESSENTIALS, component: Essentials.TodoList },
  { id: 'notes', name: 'Quick Notes', description: 'Local sticky notes', icon: FileText, category: ToolCategory.ESSENTIALS, component: Essentials.Notes },

  // Math
  { id: 'tip', name: 'Tip Calc', description: 'Calculate tips & splits', icon: DollarSign, category: ToolCategory.MATH, component: MathTools.TipCalculator },
  { id: 'disc', name: 'Discount', description: 'Sale price calculator', icon: Percent, category: ToolCategory.MATH, component: MathTools.DiscountCalculator },
  { id: 'asp', name: 'Aspect Ratio', description: 'Screen dimensions calc', icon: BoxSelect, category: ToolCategory.MATH, component: MathTools.AspectRatio },
  { id: 'base', name: 'Number Base', description: 'Bin/Oct/Dec/Hex', icon: Binary, category: ToolCategory.MATH, component: MathTools.NumberBase },
  { id: 'roman', name: 'Roman Num', description: 'Convert numbers', icon: Type, category: ToolCategory.MATH, component: MathTools.RomanNumerals },
  { id: 'stats', name: 'Statistics', description: 'Mean, Median, Mode', icon: Divide, category: ToolCategory.MATH, component: MathTools.Statistics },
  { id: 'pct', name: 'Percentage', description: 'Diff, part of, change', icon: Percent, category: ToolCategory.MATH, component: MathTools.PercentageCalc },
  { id: 'prime', name: 'Prime Checker', description: 'Check primality & factors', icon: Hash, category: ToolCategory.MATH, component: MathTools.PrimeChecker },
  { id: 'gcd', name: 'GCD & LCM', description: 'Common divisors/multiples', icon: Divide, category: ToolCategory.MATH, component: MathTools.GCDLCM },
  { id: 'geo', name: 'Geometry', description: 'Area and perimeter', icon: BoxSelect, category: ToolCategory.MATH, component: MathTools.GeometryCalc },
  { id: 'quad', name: 'Quadratic', description: 'Solve polynomial eq', icon: Activity, category: ToolCategory.MATH, component: MathTools.QuadraticSolver },
  { id: 'avg', name: 'Average', description: 'Mean of list', icon: Activity, category: ToolCategory.MATH, component: MathTools.AverageCalc },
  { id: 'sim-int', name: 'Simple Interest', description: 'Loan calculator', icon: DollarSign, category: ToolCategory.MATH, component: MathTools.SimpleInterest },
  { id: 'cmp-int', name: 'Comp Interest', description: 'Investment growth', icon: Activity, category: ToolCategory.MATH, component: MathTools.CompoundInterest },

  // Text
  { id: 'word-cnt', name: 'Word Counter', description: 'Count words, chars, and lines', icon: FileText, category: ToolCategory.TEXT, component: Texts.WordCounter },
  { id: 'case-conv', name: 'Case Converter', description: 'Transform text casing', icon: Type, category: ToolCategory.TEXT, component: Texts.CaseConverter },
  { id: 'lorem', name: 'Lorem Ipsum', description: 'Generate placeholder text', icon: Quote, category: ToolCategory.TEXT, component: Texts.LoremIpsum },
  { id: 'md', name: 'Markdown', description: 'Preview Markdown', icon: FileText, category: ToolCategory.TEXT, component: Texts.MarkdownPreview },
  { id: 'morse', name: 'Morse Code', description: 'Text to dots translator', icon: AlignLeft, category: ToolCategory.TEXT, component: Texts.MorseCode },
  { id: 'caesar', name: 'Caesar Cipher', description: 'Simple encryption', icon: Lock, category: ToolCategory.TEXT, component: Texts.CaesarCipher },
  { id: 'regex', name: 'Regex Tester', description: 'Test JS regular expressions', icon: Code, category: ToolCategory.TEXT, component: Texts.RegexTester },
  { id: 'rev', name: 'Text Reverser', description: 'Flip text backwards', icon: ArrowRightLeft, category: ToolCategory.TEXT, component: Texts.TextReverser },
  { id: 'bin-txt', name: 'Text Binary', description: 'Text to 010101', icon: Binary, category: ToolCategory.TEXT, component: Texts.TextBinary },
  { id: 'hex-txt', name: 'Text Hex', description: 'Text to Hexadecimal', icon: Hash, category: ToolCategory.TEXT, component: Texts.TextHex },
  { id: 'sort', name: 'Line Sorter', description: 'A-Z, Z-A, Length', icon: ArrowDownAZ, category: ToolCategory.TEXT, component: Texts.LineSorter },
  { id: 'dup', name: 'Dedup Lines', description: 'Remove duplicates', icon: Files, category: ToolCategory.TEXT, component: Texts.DuplicateRemover },
  { id: 'diff', name: 'Text Diff', description: 'Compare two texts', icon: Diff, category: ToolCategory.TEXT, component: Texts.TextDiff },
  { id: 'slug', name: 'Slugify', description: 'URL friendly text', icon: Link, category: ToolCategory.TEXT, component: Texts.SlugGenerator },
  { id: 'rept', name: 'Repeater', description: 'Repeat text N times', icon: Repeat, category: ToolCategory.TEXT, component: Texts.TextRepeater },

  // Converters
  { id: 'len-conv', name: 'Length', description: 'Meters, Feet, Miles', icon: Ruler, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'length' }) },
  { id: 'wgt-conv', name: 'Weight', description: 'Kg, Lbs, Oz', icon: Scale, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'weight' }) },
  { id: 'tmp-conv', name: 'Temperature', description: 'Celsius, Fahrenheit', icon: Thermometer, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'temperature' }) },
  { id: 'vol-conv', name: 'Volume', description: 'Liters, Gallons', icon: Beaker, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'volume' }) },
  { id: 'spd-conv', name: 'Speed', description: 'MPH, KM/H, Knots', icon: Gauge, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'speed' }) },
  { id: 'area-conv', name: 'Area', description: 'Sqft, Acres', icon: MapIcon, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'area' }) },
  { id: 'nrg-conv', name: 'Energy', description: 'Joules, Calories', icon: Zap, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'energy' }) },
  { id: 'prs-conv', name: 'Pressure', description: 'Pascal, Bar, PSI', icon: GaugeCircle, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'pressure' }) },
  { id: 'pwr-conv', name: 'Power', description: 'Watts, Horsepower', icon: Zap, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'power' }) },
  { id: 'agl-conv', name: 'Angle', description: 'Degrees, Radians', icon: RotateCcw, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'angle' }) },
  { id: 'dat-conv', name: 'Data', description: 'MB, GB, TB', icon: Database, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'digital' }) },
  { id: 'cook-conv', name: 'Cooking', description: 'Cups, Spoons, ml', icon: Utensils, category: ToolCategory.CONVERTERS, component: () => React.createElement(Converters.UnitConverter, { type: 'cooking' }) },
  { id: 'css-conv', name: 'CSS Units', description: 'Px to Rem', icon: FileCode, category: ToolCategory.CONVERTERS, component: Converters.CSSUnitConverter },

  // Date & Time
  { id: 'stopwatch', name: 'Stopwatch', description: 'Precise timing', icon: Timer, category: ToolCategory.DATE_TIME, component: Times.Stopwatch },
  { id: 'world-clk', name: 'World Clock', description: 'Time across the globe', icon: Globe, category: ToolCategory.DATE_TIME, component: Times.WorldClock },
  { id: 'age-calc', name: 'Age Calculator', description: 'Calculate exact age', icon: Calendar, category: ToolCategory.DATE_TIME, component: Times.AgeCalculator },
  { id: 'date-diff', name: 'Date Diff', description: 'Days between dates', icon: Calendar, category: ToolCategory.DATE_TIME, component: DateTools.DateDiff },
  { id: 'unix', name: 'Unix Time', description: 'Timestamp converter', icon: Clock, category: ToolCategory.DATE_TIME, component: DateTools.UnixTime },
  { id: 'timer', name: 'Timer', description: 'Countdown timer', icon: Hourglass, category: ToolCategory.DATE_TIME, component: DateTools.Timer },
  { id: 'pomodoro', name: 'Pomodoro', description: 'Focus timer', icon: Clock, category: ToolCategory.DATE_TIME, component: DateTools.Pomodoro },
  { id: 'work-day', name: 'Work Days', description: 'Add business days', icon: Calendar, category: ToolCategory.DATE_TIME, component: DateTools.WorkDayCalc },
  { id: 'week-num', name: 'Week Number', description: 'ISO Week counter', icon: Calendar, category: ToolCategory.DATE_TIME, component: DateTools.WeekNumber },
  { id: 'leap', name: 'Leap Year', description: 'Check year', icon: Calendar, category: ToolCategory.DATE_TIME, component: DateTools.LeapYear },
  { id: 'dec-time', name: 'Time Decimal', description: 'Hours to decimal', icon: Clock, category: ToolCategory.DATE_TIME, component: DateTools.TimeToDecimal },

  // Dev
  { id: 'uuid', name: 'UUID Gen', description: 'Generate UUID v4', icon: Hash, category: ToolCategory.DEV, component: DevTools.UUIDGenerator },
  { id: 'json', name: 'JSON Fmt', description: 'Prettify/Minify JSON', icon: Code, category: ToolCategory.DEV, component: DevTools.JSONFormatter },
  { id: 'contrast', name: 'Contrast', description: 'WCAG Color Checker', icon: Eye, category: ToolCategory.DEV, component: DevTools.ContrastChecker },
  { id: 'palette', name: 'Palette', description: 'Random color schemes', icon: Palette, category: ToolCategory.DEV, component: DevTools.PaletteGenerator },
  { id: 'hash', name: 'Hasher', description: 'SHA-256 Text Hash', icon: Hash, category: ToolCategory.DEV, component: DevTools.HashGenerator },
  { id: 'b64', name: 'Base64', description: 'Encode and decode Base64', icon: Code, category: ToolCategory.DEV, component: Converters.Base64Converter },
  { id: 'url-enc', name: 'URL Encode', description: 'Percent encoding', icon: Link, category: ToolCategory.DEV, component: DevTools.UrlEncoder },
  { id: 'html-ent', name: 'HTML Entity', description: 'Escape characters', icon: Code, category: ToolCategory.DEV, component: DevTools.HtmlEntity },
  { id: 'key-code', name: 'Key Codes', description: 'JS Event codes', icon: Key, category: ToolCategory.DEV, component: DevTools.KeyCodeFinder },
  { id: 'meta', name: 'Meta Tags', description: 'SEO generator', icon: Tag, category: ToolCategory.DEV, component: DevTools.MetaTagGen },
  { id: 'jwt', name: 'JWT Parser', description: 'Decode tokens', icon: Lock, category: ToolCategory.DEV, component: DevTools.JwtParser },
  { id: 'chmod', name: 'Chmod Calc', description: 'Unix permissions', icon: Unlock, category: ToolCategory.DEV, component: DevTools.ChmodCalc },

  // Random
  { id: 'dice', name: 'Dice Roller', description: 'Roll 3D dice', icon: Dices, category: ToolCategory.RANDOM, component: Randoms.DiceRoller },
  { id: 'coin', name: 'Coin Flip', description: 'Heads or Tails', icon: Shuffle, category: ToolCategory.RANDOM, component: Randoms.CoinFlip },
  { id: 'rng', name: 'Random Num', description: 'Min/Max generator', icon: Hash, category: ToolCategory.RANDOM, component: Randoms.RandomNumber },
  { id: 'decision', name: 'Decision', description: 'Pick from list', icon: Wand2, category: ToolCategory.RANDOM, component: Randoms.DecisionMaker },
  { id: 'pass-gen', name: 'Password Gen', description: 'Secure password creator', icon: Lock, category: ToolCategory.RANDOM, component: Texts.PasswordGenerator },
  { id: 'color', name: 'Color Picker', description: 'Pick and copy hex codes', icon: Palette, category: ToolCategory.RANDOM, component: Randoms.ColorPicker },
  { id: 'team', name: 'Team Gen', description: 'Randomize groups', icon: UserPlus, category: ToolCategory.RANDOM, component: Randoms.TeamGenerator },
  { id: 'card', name: 'Card Draw', description: 'Pick a card', icon: CreditCard, category: ToolCategory.RANDOM, component: Randoms.CardDrawer },
  { id: 'lotto', name: 'Lottery', description: 'Lucky numbers', icon: Ticket, category: ToolCategory.RANDOM, component: Randoms.LotteryPicker },
  { id: 'magic8', name: 'Magic 8 Ball', description: 'Ask a question', icon: HelpCircle, category: ToolCategory.RANDOM, component: Randoms.MagicBall },
  { id: 'rand-let', name: 'Letter', description: 'Random A-Z', icon: Type, category: ToolCategory.RANDOM, component: Randoms.RandomLetter },

  // Health
  { id: 'bmi', name: 'BMI Calc', description: 'Body Mass Index', icon: Activity, category: ToolCategory.HEALTH, component: HealthTools.BMICalculator },
  { id: 'breath', name: 'Breathing', description: 'Relaxation guide', icon: Heart, category: ToolCategory.HEALTH, component: HealthTools.BreathingBox },
  { id: 'water', name: 'Water Log', description: 'Track hydration', icon: Droplet, category: ToolCategory.HEALTH, component: HealthTools.WaterTracker },
  { id: 'bmr', name: 'BMR Calc', description: 'Calorie needs', icon: Activity, category: ToolCategory.HEALTH, component: HealthTools.BMRCalculator },
  { id: 'bf', name: 'Body Fat', description: 'Navy method estimate', icon: User, category: ToolCategory.HEALTH, component: HealthTools.BodyFat },
  { id: 'sleep', name: 'Sleep Cycle', description: 'Wake up times', icon: Moon, category: ToolCategory.HEALTH, component: HealthTools.SleepCalculator },
  { id: 'pace', name: 'Pace Calc', description: 'Speed per km', icon: Footprints, category: ToolCategory.HEALTH, component: HealthTools.PaceCalculator },

  // Hardware
  { id: 'mirror', name: 'Mirror', description: 'Use camera as mirror', icon: Camera, category: ToolCategory.HARDWARE, component: Hardware.Mirror },
  { id: 'whistle', name: 'Dog Whistle', description: 'High freq tone', icon: Speaker, category: ToolCategory.HARDWARE, component: Hardware.DogWhistle },
  { id: 'decibel', name: 'Sound Meter', description: 'Measure noise level', icon: Mic, category: ToolCategory.HARDWARE, component: Hardware.SoundMeter },
  { id: 'battery', name: 'Battery', description: 'Status info', icon: Battery, category: ToolCategory.HARDWARE, component: Hardware.BatteryInfo },
  { id: 'vib', name: 'Vibration', description: 'Test haptics', icon: Signal, category: ToolCategory.HARDWARE, component: Hardware.Vibration },
  { id: 'level', name: 'Bubble Level', description: 'Surface leveling', icon: Navigation, category: ToolCategory.HARDWARE, component: Hardware.BubbleLevel },
  { id: 'geo', name: 'Location', description: 'GPS Coordinates', icon: MapIcon, category: ToolCategory.HARDWARE, component: Hardware.Geolocation },
  { id: 'screen', name: 'Screen Test', description: 'Dead pixel check', icon: Monitor, category: ToolCategory.HARDWARE, component: Hardware.ScreenTester },
  { id: 'tts', name: 'Text to Speech', description: 'Read text aloud', icon: Speaker, category: ToolCategory.HARDWARE, component: Hardware.TextToSpeech },
  { id: 'motion', name: 'Motion', description: 'Accelerometer data', icon: Smartphone, category: ToolCategory.HARDWARE, component: Hardware.DeviceMotion },

  // Media / Games
  { id: 'metronome', name: 'Metronome', description: 'Keep the beat', icon: Music, category: ToolCategory.MEDIA, component: Hardware.Metronome },
  { id: 'scr-info', name: 'Screen Info', description: 'Resolution and DPR', icon: Monitor, category: ToolCategory.DEV, component: Hardware.ScreenInfo },
  { id: 'rps', name: 'R P S', description: 'Rock Paper Scissors', icon: Scissors, category: ToolCategory.GAMES, component: GameTools.RockPaperScissors },
  { id: 'react', name: 'Reaction', description: 'Test reflexes', icon: Gamepad2, category: ToolCategory.GAMES, component: GameTools.ReactionTime },
  { id: 'tally', name: 'Tally Counter', description: 'Count anything', icon: Plus, category: ToolCategory.GAMES, component: GameTools.TallyCounter },
  { id: 'score', name: 'Scoreboard', description: 'Track game scores', icon: ListChecks, category: ToolCategory.GAMES, component: GameTools.Scoreboard },
  { id: 'tictac', name: 'Tic Tac Toe', description: 'Classic game', icon: Gamepad2, category: ToolCategory.GAMES, component: GameTools.TicTacToe },
  { id: 'memory', name: 'Memory', description: 'Match pairs', icon: Gamepad2, category: ToolCategory.GAMES, component: GameTools.MemoryMatch },
  { id: 'simon', name: 'Simon', description: 'Follow pattern', icon: Gamepad2, category: ToolCategory.GAMES, component: GameTools.Simon },
  { id: 'whack', name: 'Whack-a-Mole', description: 'Hit targets', icon: Gamepad2, category: ToolCategory.GAMES, component: GameTools.WhackAMole },
  { id: 'sprint', name: 'Math Sprint', description: 'Speed math', icon: Zap, category: ToolCategory.GAMES, component: GameTools.MathSprint },
];
