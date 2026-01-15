class Board{
    constructor(size = 8){
        this.size = size;
        this.buildBoard(this.size);
    }
    isValidHelper(x,y){
        return x <= (this.size-1) && x >= 0 && y <= (this.size-1) && y >= 0;
    }
    buildBoard(size){
    this.visited = [];
    this.prev = [];
        for(let i = 0; i < size; i++){
            this.visited[i] = [];
            this.prev[i] = [];
            for(let j = 0; j < size; j++){
                this.visited[i][j] = false;
                this.prev[i][j] = null;
            }
        }
    }
    printBoard(){
        for(let i = 0; i < this.size; i++){
            console.log(this.visited[i]);
        }
    }
}

class Knight{
    constructor(board){
        this.directions = [
        [2, 1], [1, 2], [-1, 2], [-2, 1],
        [-2, -1], [-1, -2], [1, -2], [2, -1]];
        this.board = board;
    }

    startPos(){
        return this.start;
    }
    endPos(){
        return this.end;
    }

    findPossible(start){
        const possibleMoves = [];
        for(let [dx,dy] of this.directions){
            const newX = start[0] + dx;
            const newY = start[1] + dy;
            if(this.board.isValidHelper(newX,newY)){
                possibleMoves.push([newX,newY]);
                this.board.visited[start[0]][start[1]] = true;
            }
        }
        return possibleMoves;
    }

    knightMoves(start,end){
        const queue = [];
        queue.push(start); //0
        
        while (queue.length){
            const current = queue.shift(); //0,0
            if (current[0] === end[0] && current[1] === end[1]) break; //0,1

            for(let next of this.findPossible(current)){
                const [x,y] = next;
                if(!this.board.visited[x][y]){
                    this.board.visited[x][y] = true;
                    this.board.prev[x][y] = current;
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
    }
}





const board = new Board();
const knight = new Knight(board);
console.log(knight.knightMoves([0,0],[0,1]));






