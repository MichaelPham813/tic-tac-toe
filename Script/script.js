//Global Variable
let playerOneScore = 0;
let playerSecondScore = 0;
let turnOne = true;

//Board factory
function boardObjects(numberOfGrid)
{
    return {numberOfGrid};
}

//Game Logic Factory
function gameLogicObject()
{
    const victoryPatterns = [
        //Horizontal patterns
        [0,1,2],
        [3,4,5],
        [6,7,8],
        //Vertical patterns
        [0,3,6],
        [1,4,7],
        [2,5,8],
        //Diagonal patterns
        [0,4,8],
        [2,4,6],
    ];
    let hasWin = false;
    return {victoryPatterns,hasWin};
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

function checkWinner()
{
    let hasWin = gameLogicObject().hasWin;
    let items = [...document.querySelectorAll('.items')];
    for(patterns of gameLogicObject().victoryPatterns)
    {
        let pos1Value = items[patterns[0]].innerText;
        let pos2Value = items[patterns[1]].innerText;
        let pos3Value = items[patterns[2]].innerText;

        if(pos1Value != "" && pos2Value != "" && pos3Value != "" && pos1Value == pos2Value && pos2Value == pos3Value)
        {
            console.log(pos1Value);
            hasWin = true;
            return hasWin;
        }
        
    }
    return hasWin;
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
                turnOne = false;
                    
            }
            else{
                items[i].textContent = 'O'
                turnOne = true; 
                checkWinner();
            }
            items[i].disabled = true;
            if(checkWinner() === true)
            {
                for(let j = 0; j < items.length ; j++)
                {
                    items[j].disabled = true;
                }
            }
        });
    }  
}




initializeBoard();
gameLogic();
