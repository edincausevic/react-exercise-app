export const seedData = {
  id: '144_TS',
  version: '0.2',
  allExercises: [
    {
      "id": "fx8brk4iqkqx8hbp5l8b",
      "type": "title",
      "title": "Section 3: React Hooks",
      "videoID": "1121",
      "questionsTotal": 0,
      "tasksTotal": 0,
      "totalCorrect": 0,
      "totalFalse": 0,
      "totalTasksDone": 0,
      "section": 3,
      "sectionExercisesIndex": "1-12",
      "questions": [
      ],
      "tasks": [
      ]
    },
    {
      "id": "r8k4m2p9x7v3n6q1w5tz",
      "title": "Questions and Tasks",
      "videoID": "24",
      "section": 4,
      "done": false,
      "inProgress": false,
      "questions": [
        {
          "id": "q2b8w3k6n9p1v4m7x5yt",
          "title": "Scheduled State Updates",
          "question": "Why does logging count right after calling setCount(count + 1) still show the old value?",
          "options": [
            { "id": "o2a1w3k6n9p1v4m7x5y1", "option": "a", "text": "State updates are scheduled and applied on the next render, while the current render keeps its snapshot", "correct": true, "selected": false },
            { "id": "o2b2w3k6n9p1v4m7x5y2", "option": "b", "text": "React delays state updates until the browser idle callback runs", "correct": false, "selected": false },
            { "id": "o2c3w3k6n9p1v4m7x5y3", "option": "c", "text": "setCount only works inside useEffect callbacks", "correct": false, "selected": false },
            { "id": "o2d4w3k6n9p1v4m7x5y4", "option": "d", "text": "console.log runs before JavaScript finishes parsing the component", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q3c7v2m5p8k1n4w9x6ur",
          "title": "Two Setters Without prev",
          "question": "If count is 0 and an event handler runs setCount(count + 1); setCount(count + 1); what does count become after the re-render?",
          "options": [
            { "id": "o3a1v2m5p8k1n4w9x6u1", "option": "a", "text": "2, because React adds both increments together", "correct": false, "selected": false },
            { "id": "o3b2v2m5p8k1n4w9x6u2", "option": "b", "text": "1, because both calls read the same stale count value (0) from the current render closure", "correct": true, "selected": false },
            { "id": "o3c3v2m5p8k1n4w9x6u3", "option": "c", "text": "0, because duplicate setter calls in the same tick cancel out", "correct": false, "selected": false },
            { "id": "o3d4v2m5p8k1n4w9x6u4", "option": "d", "text": "It throws a warning and skips both updates", "correct": false, "selected": false }
          ],
          "correctAnswer": "b"
        },
        {
          "id": "q4d6n1p4k7v2m5x8w3sq",
          "title": "Using prev Updater Function",
          "question": "If count is 0 and an event handler runs setCount(prev => prev + 1); setCount(prev => prev + 1); what happens?",
          "options": [
            { "id": "o4a1n1p4k7v2m5x8w3s1", "option": "a", "text": "React queues each updater function and passes the latest pending state to the next one, resulting in 2", "correct": true, "selected": false },
            { "id": "o4b2n1p4k7v2m5x8w3s2", "option": "b", "text": "It still results in 1 because render snapshots cannot change mid-event", "correct": false, "selected": false },
            { "id": "o4c3n1p4k7v2m5x8w3s3", "option": "c", "text": "It triggers two separate re-renders synchronously inside the handler", "correct": false, "selected": false },
            { "id": "o4d4n1p4k7v2m5x8w3s4", "option": "d", "text": "prev is undefined unless passed from a parent component", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q5e5p9k2v6m1n7x4w8rp",
          "title": "useRef and Re-Renders",
          "question": "What happens when you update ref.current = 'hello' inside a React component?",
          "options": [
            { "id": "o5a1p9k2v6m1n7x4w8r1", "option": "a", "text": "It immediately forces the component to re-render with the new value", "correct": false, "selected": false },
            { "id": "o5b2p9k2v6m1n7x4w8r2", "option": "b", "text": "It updates the mutable .current value without triggering a re-render, and the value persists across renders", "correct": true, "selected": false },
            { "id": "o5c3p9k2v6m1n7x4w8r3", "option": "c", "text": "It resets back to the initial value on the next render", "correct": false, "selected": false },
            { "id": "o5d4p9k2v6m1n7x4w8r4", "option": "d", "text": "It is forbidden because refs are read-only outside JSX", "correct": false, "selected": false }
          ],
          "correctAnswer": "b"
        },
        {
          "id": "q6f4k8v1n5m9p3x7w2qn",
          "title": "useRef Persistence vs Local Variable",
          "question": "How does useRef(0) differ from a plain let count = 0 inside a function component?",
          "options": [
            { "id": "o6a1k8v1n5m9p3x7w2q1", "option": "a", "text": "useRef keeps its .current value across re-renders, while a plain local variable resets to 0 on every render", "correct": true, "selected": false },
            { "id": "o6b2k8v1n5m9p3x7w2q2", "option": "b", "text": "A plain local variable persists across renders, while useRef resets every render", "correct": false, "selected": false },
            { "id": "o6c3k8v1n5m9p3x7w2q3", "option": "c", "text": "useRef triggers a re-render whenever .current is read", "correct": false, "selected": false },
            { "id": "o6d4k8v1n5m9p3x7w2q4", "option": "d", "text": "There is no difference when used inside event handlers", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q7g3v7m4p1k6n8x2w9pm",
          "title": "When useEffect Runs",
          "question": "When does a useEffect callback execute relative to rendering and DOM updates?",
          "options": [
            { "id": "o7a1v7m4p1k6n8x2w9p1", "option": "a", "text": "Before the component function body starts executing", "correct": false, "selected": false },
            { "id": "o7b2v7m4p1k6n8x2w9p2", "option": "b", "text": "After React renders and commits changes to the DOM", "correct": true, "selected": false },
            { "id": "o7c3v7m4p1k6n8x2w9p3", "option": "c", "text": "Only when the user clicks a button", "correct": false, "selected": false },
            { "id": "o7d4v7m4p1k6n8x2w9p4", "option": "d", "text": "Instead of rendering JSX when state changes", "correct": false, "selected": false }
          ],
          "correctAnswer": "b"
        },
        {
          "id": "q8h2m6p9k3v8n1x5w4ol",
          "title": "useEffect Dependency Array",
          "question": "What does passing an empty dependency array [] to useEffect do?",
          "options": [
            { "id": "o8a1m6p9k3v8n1x5w4o1", "option": "a", "text": "Prevents the effect from ever running", "correct": false, "selected": false },
            { "id": "o8b2m6p9k3v8n1x5w4o2", "option": "b", "text": "Runs the effect after every single render", "correct": false, "selected": false },
            { "id": "o8c3m6p9k3v8n1x5w4o3", "option": "c", "text": "Runs the effect once after mount and its cleanup on unmount", "correct": true, "selected": false },
            { "id": "o8d4m6p9k3v8n1x5w4o4", "option": "d", "text": "Runs the effect only when props are undefined", "correct": false, "selected": false }
          ],
          "correctAnswer": "c"
        },
        {
          "id": "q9k4n8p2v6m1x7w3q5zt",
          "title": "useEffect With One Dependency",
          "question": "In useEffect(() => { fetchUser(userId); }, [userId]), when does the effect run?",
          "options": [
            { "id": "o9a1n8p2v6m1x7w3q5z1", "option": "a", "text": "On initial mount and after any render where userId changed compared to the previous render", "correct": true, "selected": false },
            { "id": "o9b2n8p2v6m1x7w3q5z2", "option": "b", "text": "Only when userId is set to null or undefined", "correct": false, "selected": false },
            { "id": "o9c3n8p2v6m1x7w3q5z3", "option": "c", "text": "On every render even if userId stayed the exact same value", "correct": false, "selected": false },
            { "id": "o9d4n8p2v6m1x7w3q5z4", "option": "d", "text": "Before userId is updated in state", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        }
      ],
      "tasks": [
        {
          "id": "t1k9m3p7v2n6x8q4w1zl",
          "title": "Increment Twice With prev",
          "description": "Create a %count% state starting at %0% and write a handler that increments %count% by %2% in a single click using the %prev% updater function.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "const [count, setCount] = useState(0);\n\nconst handleDoubleIncrement = () => {\n  setCount((prev) => prev + 1);\n  setCount((prev) => prev + 1);\n};",
          "done": false
        },
        {
          "id": "t2l8n4q1x6v9p3m7k5yj",
          "title": "Track Render Count Without Re-Renders",
          "description": "Use %useRef% to store a %renderCount% starting at %1% and increment it on render without triggering an extra re-render.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "const renderCount = useRef(1);\nrenderCount.current += 1;",
          "done": false
        },
        {
          "id": "t3m7p2x5k9v4n8q1w6xh",
          "title": "Log When count Changes",
          "description": "Write a %useEffect% with %count% in its dependency array that logs %count% whenever %count% changes.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "useEffect(() => {\n  console.log(count);\n}, [count]);",
          "done": false
        }
      ]
    },
    {
      "id": "42234i7solwwyst5v8cay",
      "type": "title",
      "title": "Section 4: Forms",
      "videoID": "414234",
      "questionsTotal": 0,
      "tasksTotal": 0,
      "totalCorrect": 0,
      "totalFalse": 0,
      "totalTasksDone": 0,
      "section": 4,
      "sectionExercisesIndex": "13-24",
      "questions": [
      ],
      "tasks": [
      ]
    },
    {
      "id": "k9p4x7m2v8n1q6w3z5tr",
      "title": "Questions and Tasks",
      "videoID": "25",
      "section": 4,
      "done": false,
      "inProgress": false,
      "questions": [
        {
          "id": "q1m7x3p9v2k6n8w4z5al",
          "title": "Updating Objects in setState",
          "question": "If user state is { name: 'Ana', age: 18 }, how do you update only age without losing name?",
          "options": [
            { "id": "o1b7x3p9v2k6n8w4z5a2", "option": "a", "text": "user.age = 19; setUser(user);", "correct": false, "selected": false },
            { "id": "o1c7x3p9v2k6n8w4z5a3", "option": "b", "text": "setUser({ age: 19 })", "correct": false, "selected": false },
            { "id": "o1d7x3p9v2k6n8w4z5a4", "option": "c", "text": "setUser.age(19)", "correct": false, "selected": false },
            { "id": "o1a7x3p9v2k6n8w4z5a1", "option": "d", "text": "setUser({ ...user, age: 19 })", "correct": true, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q3p5v8m2x6k9n1w7z4cj",
          "title": "Combining prev With Object State",
          "question": "How do you safely update a nested or existing object state using the previous state updater function?",
          "options": [
            { "id": "o3b5v8m2x6k9n1w7z4c2", "option": "a", "text": "setForm((prev) => { prev.email = newEmail; })", "correct": false, "selected": false },
            { "id": "o3c5v8m2x6k9n1w7z4c3", "option": "b", "text": "setForm(prev => prev.email = newEmail)", "correct": false, "selected": false },
            { "id": "o3a5v8m2x6k9n1w7z4c1", "option": "c", "text": "setForm((prev) => ({ ...prev, email: newEmail }))", "correct": true, "selected": false },
            { "id": "o3d5v8m2x6k9n1w7z4c4", "option": "d", "text": "setForm({ prev, email: newEmail })", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q4v4k1n7p5m2x9w6z8dh",
          "title": "useRef Storing Previous State",
          "question": "Why is useRef useful for tracking the previous value of a state variable across renders?",
          "options": [
            { "id": "o4a4k1n7p5m2x9w6z8d1", "option": "a", "text": "Updating ref.current inside useEffect stores the value for future renders without causing an extra render", "correct": true, "selected": false },
            { "id": "o4b4k1n7p5m2x9w6z8d2", "option": "b", "text": "useRef automatically snapshots every state change in an array", "correct": false, "selected": false },
            { "id": "o4c4k1n7p5m2x9w6z8d3", "option": "c", "text": "State variables cannot be read inside useEffect", "correct": false, "selected": false },
            { "id": "o4d4k1n7p5m2x9w6z8d4", "option": "d", "text": "useRef replaces the need for dependency arrays", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q6w2p8k5n3v9m1x7z4ff",
          "title": "Multiple Dependencies in useEffect",
          "question": "In useEffect(() => { search(query, page); }, [query, page]), when does the effect re-run?",
          "options": [
            { "id": "o6b2p8k5n3v9m1x7z4f2", "option": "a", "text": "Only when both query AND page change on the exact same render", "correct": false, "selected": false },
            { "id": "o6c2p8k5n3v9m1x7z4f3", "option": "b", "text": "Only after query changes at least twice", "correct": false, "selected": false },
            { "id": "o6d2p8k5n3v9m1x7z4f4", "option": "c", "text": "Never after initial mount", "correct": false, "selected": false },
            { "id": "o6a2p8k5n3v9m1x7z4f1", "option": "d", "text": "On mount and whenever query OR page changes between renders", "correct": true, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q7k1n6v4p8m3x2w9z7ge",
          "title": "Dependency on object.property",
          "question": "Why might someone write [user.id] instead of [user] in useEffect(() => { loadProfile(user.id); }, [user.id])?",
          "options": [
            { "id": "o7b1n6v4p8m3x2w9z7g2", "option": "a", "text": "Because useEffect cannot accept an object as a dependency", "correct": false, "selected": false },
            { "id": "o7c1n6v4p8m3x2w9z7g3", "option": "b", "text": "Because [user.id] prevents the effect from running on mount", "correct": false, "selected": false },
            { "id": "o7a1n6v4p8m3x2w9z7g1", "option": "c", "text": "To re-run only when user.id changes, avoiding re-runs when unrelated properties on user change", "correct": true, "selected": false },
            { "id": "o7d1n6v4p8m3x2w9z7g4", "option": "d", "text": "Because dot notation inside [] makes the effect synchronous", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q8m9v7x2k4p6n5w1z3hd",
          "title": "object.property vs Whole Object Reference",
          "question": "Suppose settings is { theme: 'dark', sound: true } and only sound changes to false via setSettings(prev => ({ ...prev, sound: false })). What happens with [settings.theme]?",
          "options": [
            { "id": "o8b9v7x2k4p6n5w1z3h2", "option": "a", "text": "The effect re-runs because the parent settings object was spread into a new object", "correct": false, "selected": false },
            { "id": "o8a9v7x2k4p6n5w1z3h1", "option": "b", "text": "The effect does not re-run because settings.theme is still 'dark'", "correct": true, "selected": false },
            { "id": "o8c9v7x2k4p6n5w1z3h3", "option": "c", "text": "React throws a missing dependency warning", "correct": false, "selected": false },
            { "id": "o8d9v7x2k4p6n5w1z3h4", "option": "d", "text": "settings.theme becomes undefined", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        }
      ],
      "tasks": [
        {
          "id": "t1p8x4m2v6n9k3w7z5qc",
          "title": "Update One Field in State Object",
          "description": "Given %user% state with %name% and %online%, write a handler that toggles %online% using %prev% while keeping %name%.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "const [user, setUser] = useState({ name: 'Alex', online: false });\n\nconst toggleOnline = () => {\n  setUser((prev) => ({ ...prev, online: !prev.online }));\n};",
          "done": false
        },
        {
          "id": "t2v7n3k9p1x5m8w4z6rb",
          "title": "Effect With Multiple Dependencies",
          "description": "Write a %useEffect% that logs %filter% and %sort% whenever either %filter% or %sort% changes.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "useEffect(() => {\n  console.log(filter, sort);\n}, [filter, sort]);",
          "done": false
        },
        {
          "id": "t3n6m2w8k4p9v1x5z7sa",
          "title": "Effect Depending on object.property",
          "description": "Write a %useEffect% that logs %config.apiUrl% only when %config.apiUrl% changes.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "useEffect(() => {\n  console.log(config.apiUrl);\n}, [config.apiUrl]);",
          "done": false
        },
        {
          "id": "t4k5w1x7n3p8v2m6z9ta",
          "title": "Save Latest Value in useRef Without Re-Render",
          "description": "Create a ref %latestQuery% with %useRef% and keep %latestQuery.current% updated to %query% without causing re-renders.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "const latestQuery = useRef(query);\nlatestQuery.current = query;",
          "done": false
        }
      ]
    },
    {
      "id": "522fefsf32rwwyst5v8cay",
      "type": "title",
      "title": "Section 5: Routing",
      "videoID": "414234",
      "questionsTotal": 0,
      "tasksTotal": 0,
      "totalCorrect": 0,
      "totalFalse": 0,
      "totalTasksDone": 0,
      "section": 5,
      "sectionExercisesIndex": "13-24",
      "questions": [
      ],
      "tasks": [
      ]
    },
    {
      "id": "p5t2n9w6x3k8v1q7z4rm",
      "title": "Questions and Tasks",
      "videoID": "27",
      "section": 4,
      "done": false,
      "inProgress": false,
      "questions": [
        {
          "id": "q1m8x4p2v7k5n9w3z6ab",
          "title": "Updating Object State Safely",
          "question": "What happens when you update a user state object like this?\nconst [user, setUser] = useState({ name: 'Sam', age: 16 });\nconst handleUpdate = () => {\n  setUser({ ...user, age: 17 });\n};",
          "options": [
            { "id": "o1a8x4p2v7k5n9w3z6a1", "option": "a", "text": "name stays 'Sam' and age updates to 17 on the next render", "correct": true, "selected": false },
            { "id": "o1b8x4p2v7k5n9w3z6a2", "option": "b", "text": "name is deleted and only age: 17 remains", "correct": false, "selected": false },
            { "id": "o1c8x4p2v7k5n9w3z6a3", "option": "c", "text": "age updates immediately before the handler finishes", "correct": false, "selected": false },
            { "id": "o1d8x4p2v7k5n9w3z6a4", "option": "d", "text": "React throws an error because objects cannot be spread in setState", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q2n7w3k6p1v5m9x4z8bc",
          "title": "Mutating State vs New Object",
          "question": "Why should you avoid doing this in React state?\nconst [items, setItems] = useState(['a', 'b']);\nconst addItem = () => {\n  items.push('c');\n  setItems(items);\n};",
          "options": [
            { "id": "o2b7w3k6p1v5m9x4z8b2", "option": "a", "text": ".push() does not exist on arrays in React", "correct": false, "selected": false },
            { "id": "o2c7w3k6p1v5m9x4z8b3", "option": "b", "text": "setItems clears the array whenever .push() was called", "correct": false, "selected": false },
            { "id": "o2a7w3k6p1v5m9x4z8b1", "option": "c", "text": "items keeps the same array reference, so React may not re-render", "correct": true, "selected": false },
            { "id": "o2d7w3k6p1v5m9x4z8b4", "option": "d", "text": "It only works inside useEffect", "correct": false, "selected": false }
          ],
          "correctAnswer": "c"
        },
        {
          "id": "q4v5k1n7p4m2x9w6z8de",
          "title": "Multiple Dependencies in useEffect",
          "question": "When does this effect run?\nconst [search, setSearch] = useState('');\nconst [page, setPage] = useState(1);\n\nuseEffect(() => {\n  console.log(search, page);\n}, [search, page]);",
          "options": [
            { "id": "o4a5k1n7p4m2x9w6z8d1", "option": "a", "text": "On first render and whenever search OR page changes", "correct": true, "selected": false },
            { "id": "o4b5k1n7p4m2x9w6z8d2", "option": "b", "text": "Only when both search and page change at the exact same time", "correct": false, "selected": false },
            { "id": "o4c5k1n7p4m2x9w6z8d3", "option": "c", "text": "Only after page is greater than 1", "correct": false, "selected": false },
            { "id": "o4d5k1n7p4m2x9w6z8d4", "option": "d", "text": "Never after the first render", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q5x4m9p6v1k7n3w2z5ef",
          "title": "Dependency on object.property",
          "question": "When does this effect run?\nconst [user, setUser] = useState({ name: 'Mia', theme: 'light' });\n\nuseEffect(() => {\n  console.log(user.theme);\n}, [user.theme]);",
          "options": [
            { "id": "o5a4m9p6v1k7n3w2z5e1", "option": "a", "text": "On first render and whenever user.theme changes", "correct": true, "selected": false },
            { "id": "o5b4m9p6v1k7n3w2z5e2", "option": "b", "text": "Whenever user.name changes, even if user.theme stays the same", "correct": false, "selected": false },
            { "id": "o5c4m9p6v1k7n3w2z5e3", "option": "c", "text": "Only when user is set to null", "correct": false, "selected": false },
            { "id": "o5d4m9p6v1k7n3w2z5e4", "option": "d", "text": "Before the component mounts", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q6w3p8k5n2v9m1x7z4fg",
          "title": "Simple Custom Hook",
          "question": "What does this custom hook do?\nfunction useCounter(initial = 0) {\n  const [count, setCount] = useState(initial);\n  const inc = () => setCount((prev) => prev + 1);\n  return { count, inc };\n}",
          "options": [
            { "id": "o6b3p8k5n2v9m1x7z4f2", "option": "a", "text": "Shares one global count across all components", "correct": false, "selected": false },
            { "id": "o6a3p8k5n2v9m1x7z4f1", "option": "b", "text": "Encapsulates counter state and an increment helper so components can reuse it", "correct": true, "selected": false },
            { "id": "o6c3p8k5n2v9m1x7z4f3", "option": "c", "text": "Prevents components from re-rendering when inc is called", "correct": false, "selected": false },
            { "id": "o6d3p8k5n2v9m1x7z4f4", "option": "d", "text": "Works without calling useState inside it", "correct": false, "selected": false }
          ],
          "correctAnswer": "b"
        }
      ],
      "tasks": [
        {
          "id": "t1m9v4x7k2p6n1w8z5pa",
          "title": "Update One Property in State Object",
          "description": "Create %settings% state with %{ dark: false, sound: true }% and write a function that toggles %dark% while keeping %sound%.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "const [settings, setSettings] = useState({ dark: false, sound: true });\n\nconst toggleDark = () => {\n  setSettings((prev) => ({ ...prev, dark: !prev.dark }));\n};",
          "done": false
        },
        {
          "id": "t2x8k3p6v9n2m7w4z1qb",
          "title": "Effect With Two Dependencies",
          "description": "Given %a% and %b% state, write a %useEffect% that logs %a + b% whenever %a% or %b% changes.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "useEffect(() => {\n  console.log(a + b);\n}, [a, b]);",
          "done": false
        },
        {
          "id": "t3p7n2w5k8v1x4m9z6rc",
          "title": "Effect With object.property Dependency",
          "description": "Given %player% state with %{ name: 'Leo', score: 0 }%, write a %useEffect% that logs %player.score% when %player.score% changes.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "useEffect(() => {\n  console.log(player.score);\n}, [player.score]);",
          "done": false
        },
        {
          "id": "t4k6w2n9p3v7x1m5z8sd",
          "title": "Write a Simple useFlag Custom Hook",
          "description": "Write a custom hook %useFlag% that takes %start = false% and returns %[flag, flip]% using %useState%.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "function useFlag(start = false) {\n  const [flag, setFlag] = useState(start);\n  const flip = () => setFlag((prev) => !prev);\n  return [flag, flip];\n}",
          "done": false
        }
      ]
    },
    {
      "id": "522fefsf32rwwyst5v8cay",
      "type": "title",
      "title": "Section 6: Global State and Routing",
      "videoID": "414234",
      "questionsTotal": 0,
      "tasksTotal": 0,
      "totalCorrect": 0,
      "totalFalse": 0,
      "totalTasksDone": 0,
      "section": 6,
      "sectionExercisesIndex": "13-24",
      "questions": [
      ],
      "tasks": [
      ]
    },
    {
      "id": "w7q3n8p4k1v6x9m2z5tl",
      "title": "Questions and Tasks",
      "videoID": "28",
      "section": 4,
      "done": false,
      "inProgress": false,
      "questions": [
        {
          "id": "q1n6w3k9p2v7x4m8z5aa",
          "title": "What useCallback Returns",
          "question": "What does useCallback(fn, deps) return in React?",
          "options": [
            { "id": "o1b6w3k9p2v7x4m8z5a2", "option": "a", "text": "The return value of calling fn immediately during render", "correct": false, "selected": false },
            { "id": "o1a6w3k9p2v7x4m8z5a1", "option": "b", "text": "A memoized function that stays the same across renders until a dependency in deps changes", "correct": true, "selected": false },
            { "id": "o1c6w3k9p2v7x4m8z5a3", "option": "c", "text": "A state setter function like useState", "correct": false, "selected": false },
            { "id": "o1d6w3k9p2v7x4m8z5a4", "option": "d", "text": "A DOM element reference with a .current property", "correct": false, "selected": false }
          ],
          "correctAnswer": "b"
        },
        {
          "id": "q2p5v2m8x4k9n1w7z6bb",
          "title": "useCallback With Empty Dependencies",
          "question": "When does this callback get recreated?\nconst handleReset = useCallback(() => {\n  setCount(0);\n}, []);",
          "options": [
            { "id": "o2a5v2m8x4k9n1w7z6b1", "option": "a", "text": "It stays the same function reference across re-renders because [] has no dependencies", "correct": true, "selected": false },
            { "id": "o2b5v2m8x4k9n1w7z6b2", "option": "b", "text": "It creates a brand-new function on every render", "correct": false, "selected": false },
            { "id": "o2c5v2m8x4k9n1w7z6b3", "option": "c", "text": "It only runs once on mount and never resets count", "correct": false, "selected": false },
            { "id": "o2d5v2m8x4k9n1w7z6b4", "option": "d", "text": "It throws a syntax error because [] is empty", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q3v4k1n7p5m2x9w6z8cc",
          "title": "What useMemo Caches",
          "question": "What does useMemo(() => expensiveCalc(num), [num]) cache between renders?",
          "options": [
            { "id": "o3a4k1n7p5m2x9w6z8c1", "option": "a", "text": "The cached result value of the calculation until num changes", "correct": true, "selected": false },
            { "id": "o3b4k1n7p5m2x9w6z8c2", "option": "b", "text": "A copy of the component's DOM tree", "correct": false, "selected": false },
            { "id": "o3c4k1n7p5m2x9w6z8c3", "option": "c", "text": "An event handler function reference", "correct": false, "selected": false },
            { "id": "o3d4k1n7p5m2x9w6z8c4", "option": "d", "text": "Only boolean values", "correct": false, "selected": false }
          ],
          "correctAnswer": "a"
        },
        {
          "id": "q5w2p8k5n3v9m1x7z4ee",
          "title": "Activity Component Purpose",
          "question": "What is the main benefit of wrapping UI in <Activity mode={isOpen ? 'visible' : 'hidden'}> instead of unmounting it?",
          "options": [
            { "id": "o5b2p8k5n3v9m1x7z4e2", "option": "a", "text": "It automatically deletes all component state when hidden", "correct": false, "selected": false },
            { "id": "o5c2p8k5n3v9m1x7z4e3", "option": "b", "text": "It replaces the need for useState in every child component", "correct": false, "selected": false },
            { "id": "o5a2p8k5n3v9m1x7z4e1", "option": "c", "text": "It hides the UI while keeping its state preserved when shown again", "correct": true, "selected": false },
            { "id": "o5d2p8k5n3v9m1x7z4e4", "option": "d", "text": "It only works with CSS animations", "correct": false, "selected": false }
          ],
          "correctAnswer": "c"
        }
      ],
      "tasks": [
        {
          "id": "t1p8x4m2v6n9k3w7z5qa",
          "title": "Memoize a Function With useCallback",
          "description": "Use %useCallback% to memoize a %sayHi% function that logs %name% whenever %name% changes.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "const sayHi = useCallback(() => {\n  console.log(name);\n}, [name]);",
          "done": false
        },
        {
          "id": "t2v7n3k9p1x5m8w4z6rb",
          "title": "Memoize a Value With useMemo",
          "description": "Use %useMemo% to compute %doubled% as %count * 2% whenever %count% changes.",
          "result": "",
          "note": "implement in your editor / console",
          "solution": "const doubled = useMemo(() => count * 2, [count]);",
          "done": false
        }
      ]
    }
  ]
}