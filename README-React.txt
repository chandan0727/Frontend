echo "# Frontend" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/chandan0727/Frontend.git
git push -u origin main


git remote add origin https://github.com/chandan0727/Frontend.git
git branch -M main
git push -u origin main


Step 1: Node should be installed then
		npm create vite 
			<ProjectName>
			React 
			JavaScript
			After this the project folder will created then npm install
			
:) Why the file is extension with .jsx?
	-> We can write HTML in javascript file in simple way.(HTML + JavaScript).
:) Real DOM vs Virtual DOM?
	-> Virtual DOM is the copy of real DOM , when we required any changes to smaller part of dom then we update it in virtual
		DOM and compare it with real DOM and replace the required changes part only.
:) Empty tags <> </>
:)elseint
:) We have to maintain component based architecture.
:)lucid-react npm install for icons
:) tailwindcss- utility first library
	-> npm install tailwindcss @tailwindcss/vite
	-> import tailwindcss from '@tailwindcss/vite' in index.css
:) 1.Feature based dev 2.Atomic based folder structure - we have to use combination of both.
:)context API
:)Hooks 
	->useState - state ko manage krne k liye
	->useEffect - state ko manage karne ke liye(jaise API call, DOM manipulation, eventlistener) 
	->useReducer - complex state management ke liye (Redux jaisa chhota version).
	->useRef - mutable values hold karne ke liye jo re-render trigger na karein, ya DOM access karne ke liye.
	->useMemo & useCallback - optimization ke liye,unnecessary re-renders avoid karne ke liye.
	->useContext - global state ko consume karne ke liye without prop drilling.
	

:) Two way binding - created one note-app project
:)Some concept of localstorage
:)API call by the help of 1.async-await 2.axios
:) useEffect we do mounting here
:) Routing -  with help of react router DOM library. 
	-> installation - npm react-router-dom
	-> Types: 1. BrowserRouter - nested route,dynamic route,usenavigate,404 page route
			  2.HashRouter
			  3.MemoryRouter
			  4.StaticRouter