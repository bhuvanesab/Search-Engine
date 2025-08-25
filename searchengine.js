let userInput = document.getElementById('searchInput');
let searchResultsContainer = document.getElementById('searchResults');
let spinner = document.getElementById('spinner');

function createAndAppendSearchResult(result) {
    let resultItem = document.createElement('div');
    resultItem.classList.add('result-item');
    searchResultsContainer.appendChild(resultItem);
    let {
        title,
        link,
        description
    } = result;
    let titleElement = document.createElement('a');
    titleElement.classList.add('result-title');
    titleElement.textContent = title;
    titleElement.href = link;
    titleElement.target = '_blank';
    resultItem.appendChild(titleElement);
    let titleBreakElement = document.createElement('br');
    resultItem.appendChild(titleBreakElement);
    let urlElement = document.createElement('a');
    urlElement.textContent = link;
    urlElement.href = link;
    urlElement.target = "_blank";
    urlElement.classList.add('result-url');
    resultItem.appendChild(urlElement);
    let urlBreakElement = document.createElement('br');
    resultItem.appendChild(urlBreakElement);
    let paraElement = document.createElement('p');
    paraElement.textContent = description;
    paraElement.href = link
    paraElement.classList.add('link-description');
    paraElement.target = '_blank';
    resultItem.appendChild(paraElement)

}

function displayResult(searchResult) {
    spinner.classList.toggle('d-none')
    for (let result of searchResult) {
        createAndAppendSearchResult(result)
    }


}

function wikipeadiaSearch(event) {
    if (event.key === "Enter") {
        spinner.classList.toggle('d-none')
        searchResultsContainer.textContent = ""
        let userInputValue = userInput.value;

        let options = {
            method: 'GET'
        };
        fetch("https://apis.ccbp.in/wiki-search?search=" + userInputValue, options)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsonData) {

                let {
                    search_results
                } = jsonData
                displayResult(search_results);


            });
    }
}






userInput.addEventListener('keydown', wikipeadiaSearch)
