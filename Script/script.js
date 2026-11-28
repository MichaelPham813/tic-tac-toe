//Global Variable
let playerOneScore = 0;
let playerSecondScore = 0;
let turnOne = true;

//Board factory
function boardObjects(numberOfGrid)
{
    const playerScore = 0;
    return {numberOfGrid,playerScore};
}

//Board Initializer
function initializeBoard()
{
    const theContainer = document.getElementById('container');
    const gridNumbers = boardObjects(9).numberOfGrid;

    const gridContainers = () => {
       var containers = document.createElement('div');
       containers.setAttribute('class','grid-containers');
       return containers;
    }
    const gridItemsContainers = () => {
        var gridContainers = document.createElement('div');
        gridContainers.setAttribute('class','grid-items');
        return gridContainers;
    }

    const mainContainer = gridContainers();
    const itemGrid = gridItemsContainers();
    
    for(let i = 0; i < gridNumbers; i++)
    {
        const items = document.createElement('button');
        items.setAttribute('class','items');
        itemGrid.appendChild(items);
    }
    mainContainer.appendChild(itemGrid);
    theContainer.appendChild(mainContainer);
}

function gameLogic()
{
    const items = document.querySelectorAll('button');
    for(let i = 0; i < items.length; i++)
    {
        items[i].addEventListener('click', function(){
            if(turnOne == true)
            {
                items[i].textContent = 'X'
                items[i].disabled = true;
                turnOne = false;
                
            }
            else{
                items[i].textContent = 'O'
                items[i].disabled = true;
                turnOne = true;
                
            }
        });
    }

}




initializeBoard();
gameLogic();