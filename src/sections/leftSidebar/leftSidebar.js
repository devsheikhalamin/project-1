import { mainMenuListItems } from "../../data/data,js";

console.log(mainMenuListItems);

let siteLogo = ` <div class="h-[55px] flex items-center">
                     <a href="#">
                        <img src="src/images/logo.png" alt="yellow cafe" />
                     </a>
                  </div> `;


  
 let mainMenu = ` <nav class="mt-[10px]">
        <ul>
          <li class="mb-[10px]">
            <a
              href="#"
              class="bg-primary block flex px-[10px] py-[8px] rounded-[6px]" >


              <span class="block pl-[10px] text-white">Food Carts</span>
            </a>
          </li>

          <li class="mb-[10px] hover:bg-amber-400 rounded-[6px]">
            <a href="#" class="block flex px-[10px] py-[8px]">
              <svg
                width="25"
                height="22"
                viewBox="0 0 25 22"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M22.5738 1.49576C19.8981 -0.784512 15.9186 -0.374356 13.4625 2.15982L12.5006 3.15104L11.5387 2.15982C9.08751 -0.374356 5.10314 -0.784512 2.42736 1.49576C-0.639049 4.11295 -0.800182 8.81022 1.94396 11.6471L11.3922 21.403C12.0026 22.0329 12.9938 22.0329 13.6041 21.403L23.0524 11.6471C25.8014 8.81022 25.6402 4.11295 22.5738 1.49576Z"
                />
              </svg>

              <span class="block pl-[10px] text-white">Food Carts</span>
            </a>
          </li>

          <li class="mb-[10px] hover:bg-amber-400 rounded-[6px]">
            <a href="#" class="block flex px-[10px] py-[8px]">

              <span class="block pl-[10px] text-white">favorite</span>
            </a>
          </li>
        </ul>
      </nav> `; 
      
      let footer = `<div class="bg-primary h-[100px] rounded-[8px] flex justify-center items-center absolute laf-[20px] bottom-[20px] w-[calc(100%-40px)]">
        <p class="text-white text-center pt-[10px]">
          <span class="block font-[700] text-[20px]">2 Orders</span>
          <span>in queue</span>
        </p>
      </div>`;


   let leftSidebarElements = siteLogo + mainMenu + footer;
   
   export default leftSidebarElements;