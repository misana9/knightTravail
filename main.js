class Board{
    constructor(size = 8){
        this.size = size;
        this.createBoard(this.size);
    }

    createBoard(){
        this.prev = [];
        this.visited = [];
        for(let i = 0; i < this.size; i++){
            this.prev[i] = [];
            this.visited[i] = [];
            for(let j = 0; j < this.size; j++){
                this.prev[i][j] = null;
                this.visited[i][j] = false;
            }
        }
    }

    isValid(x,y){
        if((x >= 0 && x < this.size) && (y >= 0 && y < this.size)){
            return true;
        }
        return false;
    }
}

class Knight{
    constructor(board){
        this.board = board;
        this.directions = [
        [2, 1], [1, 2], [-1, 2], [-2, 1],
        [-2, -1], [-1, -2], [1, -2], [2, -1]];
    }

    getPossible(start){
        const possibleMoves = [];
        for(let [dx,dy] of this.directions){
            const newX = dx + start[0];
            const newY = dy + start[1];
            if(this.board.isValid(newX,newY)){
                possibleMoves.push([newX,newY]);
                this.board.visited[start[0]][start[1]] = true;
            }
        }
        return possibleMoves;
    }

    knightMoves(start,end){
        const queue = [];
        queue.push(start);
        while(queue.length){
            const current = queue.shift(); //3,3
            if((current[0] === end[0]) && (current[1] === end[1])) break; 
            
            for(let next of this.getPossible(current)){
                const [x,y] = next;
                if(this.board.visited[x][y] === false){
                    this.board.prev[x][y] = current;
                    this.board.visited[x][y] = true;
                    queue.push([x,y]);
                }
            }
        }
        let path = []; //0,1
        let current = end; //0,1
        while(current){
            path.unshift(current);
            current = this.board.prev[current[0]][current[1]];
        }
        console.log("You made it in " + (path.length-1) + " moves! Heres your path:");
        for(let x of path){
            console.log(x);
        }
    }
}

const board = new Board();
const knight = new Knight(board);

knight.knightMoves([0,0],[7,7]);

//0,0